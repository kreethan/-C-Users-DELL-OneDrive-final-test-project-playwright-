const loc=require('../locators/home.locators');

class HomePage

{
  constructor(page) 
  {
    this.page = page;
  }

  async goto(){await this.page.goto('/');}
  async clickRegister(){await this.page.locator(loc.registerLink).click();}
  async clickLogin(){await this.page.locator(loc.loginLink).click();}
  async search(k){await this.page.locator(loc.searchBox).fill(k);
  await this.page.locator(loc.searchBtn).click();}
  async openCategory(n){await this.page.locator(loc.category(n)).first().click();}
  async openCart(){await this.page.locator(loc.cartLink).click();} 

}
module.exports={HomePage};