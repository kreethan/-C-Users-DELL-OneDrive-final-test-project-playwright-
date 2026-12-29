const loc=require('../locators/register.locators');

class RegisterPage

{ constructor(page)
    {
            this.page=page;

    }

  async register(u,email){ await this.page.locator(loc.genderMale).check();
    await this.page.locator(loc.firstName).fill(u.firstName);
    await this.page.locator(loc.lastName).fill(u.lastName);
    await this.page.locator(loc.email).fill(email);
    await this.page.locator(loc.password).fill(u.password);
    await this.page.locator(loc.confirmPassword).fill(u.password);
    await this.page.locator(loc.registerBtn).click();
    await this.page.locator(loc.continueBtn).click(); } }
module.exports={RegisterPage};