const {expect}=require('@playwright/test');
const loc=require('../locators/cart.locators');
class CartPage

{ 
    constructor(page)
    {
        this.page=page;
    }
  async verify(name,qty)
  {
     const row=this.page.locator(loc.row).filter({hasText:name});
    await expect(row).toBeVisible(); 
    await expect(row.locator(loc.qty)).toHaveValue(qty);
 }
  async checkout()
  {
     await this.page.locator(loc.terms).check();
    await this.page.locator(loc.checkoutBtn).click();
 } }
module.exports={CartPage};
