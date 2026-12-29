const loc=require('../locators/login.locators');

class LoginPage
{ 
    constructor(page)
    {
        this.page=page;
    }
  async login(email,password)
  {
    
    await this.page.locator(loc.email).fill(email);
    await this.page.locator(loc.password).fill(password);
    await this.page.locator(loc.loginBtn).click(); 

} }

module.exports={LoginPage};
