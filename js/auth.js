function isLoggedIn() { return !!localStorage.getItem('token'); }

function login(token) { localStorage.setItem('token', token); }

function logout() { localStorage.removeItem('token'); }

function getUser() { return JSON.parse(localStorage.getItem('user')); }

function setUser(user) { localStorage.setItem('user', JSON.stringify(user)); }

