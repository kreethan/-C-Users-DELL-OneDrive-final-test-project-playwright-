

const homeLocators = 

{
  registerLink:"a[href='/register']",
  loginLink:"a[href='/login']",
  logoutLink:"a[href='/logout']",
  searchBox:'#small-searchterms',
  searchBtn:'.search-box-button',
  cartLink:'#topcartlink a',
  
  category:(n)=>`.block-category-navigation a:has-text("${n}")`
};

module.exports = homeLocators;