const API_BASE_URL = 'https://fakestoreapi.com';

async function fetchProducts() { const res = await fetch(API_BASE_URL + '/products'); return res.json(); }

