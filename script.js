// بيانات قواعد البيانات الافتراضية
const defaultDatabases = [
    {
        id: "1",
        name: "قاعدة بيانات الأدوات التقنية",
        description: "قاعدة بيانات شاملة لجميع الأدوات التقنية المتاحة",
        fileUrl: "databases/tech-tools.db",
        version: "1.0.0"
    },
    {
        id: "2",
        name: "قاعدة بيانات البرامج",
        description: "قاعدة بيانات للبرامج والتطبيقات المدفوعة والمجانية",
        fileUrl: "databases/software.db",
        version: "1.0.0"
    },
    {
        id: "3",
        name: "قاعدة بيانات الألعاب",
        description: "قاعدة بيانات لألعاب الكمبيوتر والجوال",
        fileUrl: "databases/games.db",
        version: "1.0.0"
    }
];

// بيانات الأداة الافتراضية
const defaultToolInfo = {
    name: "TechSave Tool",
    version: "1.0.0",
    downloadUrl: "#",
    description: "أداة TechSave لحفظ وتنظيم التقنية"
};

// تحميل البيانات من localStorage
function loadData() {
    let databases = JSON.parse(localStorage.getItem('techsave_databases'));
    if (!databases) {
        databases = defaultDatabases;
        localStorage.setItem('techsave_databases', JSON.stringify(databases));
    }
    
    let toolInfo = JSON.parse(localStorage.getItem('techsave_tool'));
    if (!toolInfo) {
        toolInfo = defaultToolInfo;
        localStorage.setItem('techsave_tool', JSON.stringify(toolInfo));
    }
    
    return { databases, toolInfo };
}

// حفظ البيانات في localStorage
function saveDatabases(databases) {
    localStorage.setItem('techsave_databases', JSON.stringify(databases));
}

function saveToolInfo(toolInfo) {
    localStorage.setItem('techsave_tool', JSON.stringify(toolInfo));
}

// عناصر DOM
const dropdownBtn = document.getElementById('dropdownBtn');
const dropdownMenu = document.getElementById('dropdownMenu');
const selectedDbText = document.getElementById('selectedDbText');
const dbInfo = document.getElementById('dbInfo');
const dbDesc = document.getElementById('dbDesc');
const dbVersion = document.getElementById('dbVersion');
const downloadBtn = document.getElementById('downloadBtn');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');

let selectedDb = null;

// تحميل القائمة المنسدلة
function loadDropdown() {
    const { databases } = loadData();
    
    dropdownMenu.innerHTML = '';
    
    databases.forEach(db => {
        const item = document.createElement('button');
        item.className = 'dropdown-item';
        item.innerHTML = `
            <div class="dropdown-item-name">${db.name}</div>
            <div class="dropdown-item-desc">${db.description}</div>
        `;
        item.addEventListener('click', () => selectDatabase(db));
        dropdownMenu.appendChild(item);
    });
}

// اختيار قاعدة بيانات
function selectDatabase(db) {
    selectedDb = db;
    selectedDbText.textContent = db.name;
    dbInfo.style.display = 'block';
    dbDesc.textContent = db.description;
    dbVersion.textContent = `الإصدار: ${db.version}`;
    downloadBtn.disabled = false;
    dropdownBtn.classList.remove('active');
    dropdownMenu.classList.remove('active');
}

// تحميل القاعدة
function downloadDatabase() {
    if (!selectedDb) return;
    
    // إنشاء رابط تحميل وهمي
    const link = document.createElement('a');
    link.href = 'data:text/plain;charset=utf-8,' + encodeURIComponent(
        `قاعدة بيانات: ${selectedDb.name}\nالإصدار: ${selectedDb.version}\nالوصف: ${selectedDb.description}`
    );
    link.download = `${selectedDb.name.replace(/\s+/g, '_')}_v${selectedDb.version}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// التعامل مع القائمة المنسدلة
dropdownBtn.addEventListener('click', () => {
    dropdownBtn.classList.toggle('active');
    dropdownMenu.classList.toggle('active');
});

// إغلاق القائمة عند النقر خارجها
document.addEventListener('click', (e) => {
    if (!dropdownBtn.contains(e.target) && !dropdownMenu.contains(e.target)) {
        dropdownBtn.classList.remove('active');
        dropdownMenu.classList.remove('active');
    }
});

// تحميل القاعدة
downloadBtn.addEventListener('click', downloadDatabase);

// القائمة المتنقلة
mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
});

// إغلاق القائمة المتنقلة عند النقر على رابط
mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
    });
});

// التأثيرات الحركية عند التمرير
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// تهيئة الصفحة
document.addEventListener('DOMContentLoaded', () => {
    loadDropdown();
    
    // إضافة تأثيرات للعناصر
    document.querySelectorAll('.section, .feature-card, .card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(el);
    });
    
    // التأثير الأولي للـ Hero
    document.querySelector('.hero').classList.add('fade-in');
});

// Export للاستخدام في الصفحات الأخرى
window.techsaveData = {
    loadData,
    saveDatabases,
    saveToolInfo,
    defaultDatabases,
    defaultToolInfo
};
