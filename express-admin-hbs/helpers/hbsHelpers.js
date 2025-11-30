const path = require('path');
const hbs = require('hbs');

hbs.registerPartials(path.join(__dirname, '../views/partials'));

hbs.registerHelper('isActive', function(currentPage, menuItem) {
  return currentPage === menuItem ? 'active' : '';
});

hbs.registerHelper('showSidebar', function(title) {
  return title !== 'Home' && title !== 'Login' && title !== 'Register' && title !== 'API List';
});

hbs.registerHelper('hideSidebar', function(title) {
  return title === 'Home' || title === 'Login' || title === 'Register' || title === 'API List';
});

hbs.registerHelper('inc', function(value) {
  return parseInt(value) + 1;
});

hbs.registerHelper('eq', function(a, b) {
  return a === b;
});

module.exports = hbs;