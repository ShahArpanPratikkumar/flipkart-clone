function getSearchQuery() { const urlParams = new URLSearchParams(window.location.search); return urlParams.get('q'); }

function setSearchQuery(q) { const url = new URL(window.location); url.searchParams.set('q', q); window.history.pushState({}, '', url); }

function clearSearch() { const url = new URL(window.location); url.searchParams.delete('q'); window.history.pushState({}, '', url); }

function filterProductsBySearch(products, query) { return products.filter(p => p.title.toLowerCase().includes(query.toLowerCase())); }

function sortProductsByPrice(products, asc = true) { return products.sort((a, b) => asc ? a.price - b.price : b.price - a.price); }

function sortProductsByRating(products) { return products.sort((a, b) => b.rating.rate - a.rating.rate); }

function getRecentSearches() { return JSON.parse(localStorage.getItem('recentSearches')) || []; }

function addRecentSearch(query) { let searches = getRecentSearches(); if (!searches.includes(query)) { searches.unshift(query); searches = searches.slice(0, 5); localStorage.setItem('recentSearches', JSON.stringify(searches)); } }

function clearRecentSearches() { localStorage.removeItem('recentSearches'); }

function renderSearchSuggestions(suggestions, container) { container.innerHTML = suggestions.map(s => '<div class="suggestion-item">' + s + '</div>').join(''); }

function hideSearchSuggestions(container) { container.innerHTML = ''; }

