const AUTH_KEY = 'techsave_auth';

function login(email, password) {
    if (email === 'ADMINtechsave@gmail.com' && password === 'tech@save!@#123321') {
        localStorage.setItem(AUTH_KEY, JSON.stringify({ email, role: 'admin' }));
        return { success: true, role: 'admin' };
    } else {
        localStorage.setItem(AUTH_KEY, JSON.stringify({ email, role: 'user' }));
        return { success: true, role: 'user' };
    }
}

function googleLogin() {
    // Simulated Google Login
    const mockEmail = 'user' + Math.floor(Math.random() * 1000) + '@gmail.com';
    localStorage.setItem(AUTH_KEY, JSON.stringify({ email: mockEmail, role: 'user' }));
    return { success: true, role: 'user' };
}

function logout() {
    localStorage.removeItem(AUTH_KEY);
    window.location.href = 'index.html';
}

function getCurrentUser() {
    const user = localStorage.getItem(AUTH_KEY);
    return user ? JSON.parse(user) : null;
}

function requireAdmin() {
    const user = getCurrentUser();
    if (!user || user.role !== 'admin') {
        window.location.href = 'index.html';
    }
}
