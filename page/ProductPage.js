const {expect}=require('@playwright/test');
const loc=require('../locators/product.locators');
class ProductPage

{ constructor(page)
    
    {
        this.page=page;
    }
  async addFromList(name)
  { const item=this.page.locator(loc.itemBox).filter({hasText:name}).first();
     await item.locator(loc.addToCartBtn).click();
     await expect(this.page.locator(loc.notification)).toContainText('added to your shopping cart'); 
    
    }
  async openAndAdd(name,qty='1')
  { 
    const item=this.page.locator(loc.itemBox).filter({hasText:name}).first();
    await item.locator(loc.productLink(name)).click();
    await this.page.locator(loc.qty).fill(qty);
    await this.page.locator(loc.addToCartDetail).click();
    await expect(this.page.locator(loc.notification)).toContainText('added to your shopping cart'); 
} }
module.exports={ProductPage};
