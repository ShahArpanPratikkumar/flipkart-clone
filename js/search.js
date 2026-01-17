function getSearchQuery() { const urlParams = new URLSearchParams(window.location.search); return urlParams.get('q'); }

