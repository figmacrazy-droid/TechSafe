document.addEventListener('DOMContentLoaded', () => {
    // Ensure the user is an admin
    requireAdmin();

    const logoutBtn = document.getElementById('logout-btn');
    logoutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        logout();
    });

    // Populate current tool link
    const toolLinkInput = document.getElementById('tool-link');
    toolLinkInput.value = getToolLink();

    // Handle tool link update
    document.getElementById('update-tool-form').addEventListener('submit', (e) => {
        e.preventDefault();
        setToolLink(toolLinkInput.value);
        alert('تم تحديث رابط الأداة بنجاح!');
    });

    // Handle new database addition
    document.getElementById('add-db-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const title = document.getElementById('db-title').value;
        const version = document.getElementById('db-version').value;
        const fileInput = document.getElementById('db-file');

        if (fileInput.files.length === 0) {
            alert('الرجاء اختيار ملف قاعدة البيانات');
            return;
        }

        const file = fileInput.files[0];
        const fileName = file.name;

        const reader = new FileReader();
        reader.onload = function(event) {
            const fileData = event.target.result;
            addDatabase(title, version, fileData, fileName);
            alert('تم رفع وإضافة قاعدة البيانات بنجاح!');
            
            // Reset form
            e.target.reset();
            renderAdminDatabases();
        };
        reader.onerror = function() {
            alert('حدث خطأ أثناء قراءة الملف.');
        };
        reader.readAsDataURL(file);
    });

    // Initial render
    renderAdminDatabases();
});

function renderAdminDatabases() {
    const dbs = getDatabases();
    const container = document.getElementById('admin-db-list');
    
    container.innerHTML = '';

    if (dbs.length === 0) {
        container.innerHTML = '<p style="text-align:center; color:#888;">لا توجد قواعد بيانات.</p>';
        return;
    }

    dbs.forEach(db => {
        const card = document.createElement('div');
        card.className = 'db-card glass-panel';
        card.style.marginBottom = '10px';
        
        card.innerHTML = `
            <div class="db-info">
                <h3>${db.title}</h3>
                <p>الإصدار: ${db.version}</p>
            </div>
            <button onclick="removeDb(${db.id})" class="btn-red">حذف</button>
        `;
        
        container.appendChild(card);
    });
}

function removeDb(id) {
    if(confirm('هل أنت متأكد من حذف قاعدة البيانات هذه؟')) {
        deleteDatabase(id);
        renderAdminDatabases();
    }
}
