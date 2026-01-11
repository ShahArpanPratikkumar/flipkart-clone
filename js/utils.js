function formatPrice(price) { return 'â‚¹' + Number(price).toLocaleString('en-IN'); }

function calculateDiscount(original, discounted) { return Math.round(((original - discounted) / original) * 100); }

