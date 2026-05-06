document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize UI based on Auth state
    const user = getCurrentUser();
    const loginBtn = document.getElementById('login-btn');
    const logoutBtn = document.getElementById('logout-btn');
    const adminBtn = document.getElementById('admin-btn');
    
    if (user) {
        loginBtn.style.display = 'none';
        logoutBtn.style.display = 'block';
        if (user.role === 'admin') {
            adminBtn.style.display = 'block';
        }
    }

    logoutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        logout();
    });

    // 2. Fetch and render data from DB
    const toolLinkBtn = document.getElementById('download-tool-btn');
    if (toolLinkBtn) {
        toolLinkBtn.href = getToolLink();
    }

    renderDatabases();

    // 3. Login Modal Logic
    const loginModal = document.getElementById('login-modal');
    loginBtn.addEventListener('click', (e) => {
        e.preventDefault();
        loginModal.classList.add('active');
    });

    document.getElementById('close-modal').addEventListener('click', () => {
        loginModal.classList.remove('active');
    });

    document.getElementById('login-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        
        const result = login(email, password);
        if (result.success) {
            if (result.role === 'admin') {
                window.location.href = 'admin.html';
            } else {
                window.location.reload();
            }
        }
    });

    document.getElementById('google-login-btn').addEventListener('click', () => {
        const result = googleLogin();
        if (result.success) {
            window.location.reload();
        }
    });
});

function renderDatabases() {
    const dbs = getDatabases();
    const container = document.getElementById('databases-list');
    if(!container) return;

    container.innerHTML = '';

    if (dbs.length === 0) {
        container.innerHTML = '<p style="text-align:center; color:#888;">لا توجد قواعد بيانات متاحة حالياً.</p>';
        return;
    }

    dbs.forEach(db => {
        const card = document.createElement('div');
        card.className = 'db-card glass-panel';
        
        card.innerHTML = `
            <div class="db-info">
                <h3>${db.title}</h3>
                <p>الإصدار: ${db.version} | تاريخ الإصدار: ${db.date}</p>
            </div>
            <a href="${db.fileData || db.link}" class="btn-cyan" download="${db.fileName || 'database.db'}">تحميل القاعدة</a>
        `;
        
        container.appendChild(card);
    });
}
