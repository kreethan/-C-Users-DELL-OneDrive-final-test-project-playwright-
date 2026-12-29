const {expect}=require('@playwright/test');
const loc=require('../locators/checkout.locators');
class CheckoutPage
{
     constructor(page)
    {
        this.page=page;
    }
  async billing(address,email)
  { 
    await this.page.locator(loc.billingContinue).waitFor({state:'visible'});
    if(await this.page.locator(loc.firstName).isVisible())
    { 
      await this.page.locator(loc.firstName).fill(address.firstName);
      await this.page.locator(loc.lastName).fill(address.lastName);
      await this.page.locator(loc.email).fill(email);
      await this.page.locator(loc.country).selectOption({label:address.country});
      await this.page.locator(loc.city).fill(address.city);
      await this.page.locator(loc.address1).fill(address.address1);
      await this.page.locator(loc.zip).fill(address.zip);
      await this.page.locator(loc.phone).fill(address.phone); }
      await this.page.locator(loc.billingContinue).click();
     }
  async complete(payment, card) {
  await this.page.locator(loc.shippingContinue).click();

  await this.page.locator(loc.shippingMethodContinue).waitFor({ state: 'visible' });
  await this.page.locator(loc.shippingMethodContinue).click();

  if (payment === 'CreditCard') {
    await this.page.locator(loc.creditCard).check();
  }
  await this.page.locator(loc.paymentMethodContinue).click();

  if (payment === 'CreditCard') {
    await this.page.locator(loc.cardType).selectOption({ label: card.type });
    await this.page.locator(loc.cardHolder).fill(card.holder);
    await this.page.locator(loc.cardNumber).fill(card.number);
    await this.page.locator(loc.expireMonth).selectOption(card.month);
    await this.page.locator(loc.expireYear).selectOption(card.year);
    await this.page.locator(loc.cardCode).fill(card.code);
  }

  await this.page.locator(loc.paymentInfoContinue).waitFor({ state: 'visible' });
  await this.page.locator(loc.paymentInfoContinue).click();

  await this.page.locator(loc.confirmBtn).waitFor({ state: 'visible' });
  await this.page.locator(loc.confirmBtn).click();
  await expect(this.page.locator(loc.success))
    .toContainText('successfully processed', { timeout: 20000 });
}
} 
module.exports={CheckoutPage};