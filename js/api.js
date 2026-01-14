const API_BASE_URL = 'https://fakestoreapi.com';

async function fetchProducts() { const res = await fetch(API_BASE_URL + '/products'); return res.json(); }

async function fetchProductById(id) { const res = await fetch(API_BASE_URL + '/products/' + id); return res.json(); }

async function fetchCategories() { const res = await fetch(API_BASE_URL + '/products/categories'); return res.json(); }

async function fetchProductsByCategory(cat) { const res = await fetch(API_BASE_URL + '/products/category/' + cat); return res.json(); }

