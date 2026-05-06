// بيانات الأدمن
const ADMIN_EMAIL = 'ADMINtechsave@gmail.com';
const ADMIN_PASSWORD = 'tech@save!@#123321';

// عناصر DOM
const loginForm = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const errorMessage = document.getElementById('errorMessage');
const loginBtn = document.getElementById('loginBtn');
const btnText = document.getElementById('btnText');
const togglePassword = document.getElementById('togglePassword');
const googleBtn = document.getElementById('googleBtn');

// تبديل إظهار كلمة المرور
togglePassword.addEventListener('click', () => {
    const type = passwordInput.type === 'password' ? 'text' : 'password';
    passwordInput.type = type;
    
    // تغيير الأيقونة
    togglePassword.innerHTML = type === 'password' ? 
        `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
            <circle cx="12" cy="12" r="3"></circle>
        </svg>` :
        `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
            <line x1="1" y1="1" x2="23" y2="23"></line>
        </svg>`;
});

// تسجيل الدخول بـ Google
googleBtn.addEventListener('click', () => {
    alert('Google Sign In سيتم دعمه لاحقاً - استخدم تسجيل الدخول العادي');
});

// عرض رسالة خطأ
function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.add('active');
    
    setTimeout(() => {
        errorMessage.classList.remove('active');
    }, 5000);
}

// تحميل حالة التحميل
function setLoading(loading) {
    if (loading) {
        loginBtn.disabled = true;
        btnText.textContent = 'جاري تسجيل الدخول...';
        document.getElementById('btnArrow').style.display = 'none';
        loginBtn.innerHTML += '<div class="spinner" style="margin-right: 0.5rem;"></div>';
    } else {
        loginBtn.disabled = false;
        btnText.textContent = 'تسجيل الدخول';
        document.getElementById('btnArrow').style.display = 'inline';
        const spinner = loginBtn.querySelector('.spinner');
        if (spinner) spinner.remove();
    }
}

// معالجة تسجيل الدخول
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    
    if (!email || !password) {
        showError('يرجى إدخال البريد الإلكتروني وكلمة المرور');
        return;
    }
    
    setLoading(true);
    
    // محاكاة تأخير الشبكة
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // التحقق من بيانات الأدمن
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
        // حفظ بيانات الجلسة
        const userData = {
            email: ADMIN_EMAIL,
            name: 'TechSave Admin',
            role: 'admin',
            loginTime: new Date().toISOString()
        };
        
        localStorage.setItem('techsave_user', JSON.stringify(userData));
        
        // الانتقال للوحة التحكم
        window.location.href = 'dashboard.html';
    } else {
        setLoading(false);
        showError('البريد الإلكتروني أو كلمة المرور غير صحيحة');
    }
});

// التحقق من عدم وجود جلسة نشطة
window.addEventListener('DOMContentLoaded', () => {
    const user = localStorage.getItem('techsave_user');
    if (user) {
        // إذا كان المستخدم مسجل دخوله، انتقل للوحة التحكم
        window.location.href = 'dashboard.html';
    }
});
