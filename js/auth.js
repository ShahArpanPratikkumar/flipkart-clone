function isLoggedIn() { return !!localStorage.getItem('token'); }

function login(token) { localStorage.setItem('token', token); }

function logout() { localStorage.removeItem('token'); }

