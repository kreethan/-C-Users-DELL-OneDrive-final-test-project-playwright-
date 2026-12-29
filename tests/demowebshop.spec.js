
const { test, expect } = require('@playwright/test');
const { HomePage } = require('../page/HomePage');
const { RegisterPage } = require('../page/RegisterPage');
const { LoginPage } = require('../page/LoginPage');
const { ProductPage } = require('../page/ProductPage');
const { CartPage } = require('../page/CartPage');
const { CheckoutPage } = require('../page/CheckoutPage');
const data=require('../test-data/test_data.json');
const homeLoc=require('../locators/home.locators');
const loginLoc=require('../locators/login.locators');

async function login(page)
{
    const home=new HomePage(page); 
  await home.goto(); await home.clickLogin();
  await new LoginPage(page).login(data.existingUser.email,data.existingUser.password);
  await expect(page.locator(homeLoc.logoutLink)).toBeVisible(); return home; 
}
async function order(page,email,payment='COD')
{ 
    await new CartPage(page).checkout();
  const cart=new CheckoutPage(page);
   await cart.billing(data.address,email);
  await cart.complete(payment,data.card);
 }

test('TC_01 Register, laptop, COD order',async({page})=>
    {
  const home=new HomePage(page); 
  await home.goto(); 
  await home.clickRegister();
  const email=`karthik${Date.now()}@gmail.com`;
  await test.step('Register',
  
    async()=>new RegisterPage(page).register(data.newUser,email));
    
  await home.search('laptop'); 
  await new ProductPage(page).addFromList(data.products.laptop);
  await home.openCart(); 
  await new CartPage(page).verify(data.products.laptop,'1');
  await order(page,email); 
});

test('TC_02 Without login book, then login order',async({page})=>
    {
  const home=new HomePage(page); 
  await home.goto(); 
  await home.search('book');
  await new ProductPage(page).addFromList(data.products.book);
  await home.openCart();
  await new CartPage(page).checkout();
  await new LoginPage(page).login(data.existingUser.email,data.existingUser.password);
  await order(page,data.existingUser.email); 
});

test('TC_03 Login, Casual Golf Belt, COD order',async({page})=>
    {
  const home=await login(page);
  await home.openCategory('Apparel & Shoes');
  await new ProductPage(page).openAndAdd(data.products.belt,'1');
  await home.openCart();
  await order(page,data.existingUser.email); 
});

test('TC_04 Belt + Blue Jeans, COD order',async({page})=>
     {
  const home=await login(page);
  const productPage=new ProductPage(page);
  await home.openCategory('Apparel & Shoes'); 
  await productPage.openAndAdd(data.products.belt,'1');
  await home.openCategory('Apparel & Shoes'); 
  await productPage.openAndAdd(data.products.jeans,'1');
  await home.openCart(); const c=new CartPage(page);
  await c.verify(data.products.belt,'1');
  await c.verify(data.products.jeans,'1');
  await order(page,data.existingUser.email); 
});

test('TC_05 Login, Belt, Credit Card order',async({page})=>
    {
  const home=await login(page);
  await home.openCategory('Apparel & Shoes');
  await new ProductPage(page).openAndAdd(data.products.belt,'1');
  await home.openCart(); 
  await order(page,data.existingUser.email,'CreditCard');
 });

test('TC_06 Wrong password',async({page})=>
    {
  const home =new HomePage(page); 
  await home.goto(); 
  await home.clickLogin();
  await new LoginPage(page).login(data.existingUser.email,data.wrongPassword);
  await expect(page.locator(loginLoc.error)).toContainText('credentials provided are incorrect');
  await expect(page.locator(homeLoc.logoutLink)).toHaveCount(0);
 });

test('TC_07 Login, book, verify cart',async({page})=>
    {
  const home =await login(page); 
  await home.search('book');
  await new ProductPage(page).addFromList(data.products.book); 
  await home.openCart();
  await new CartPage(page).verify(data.products.book,'1'); 
});

test('TC_08 Without login search ring and soap',async({page})=>
    {
  const home=new HomePage(page); 
  await home.goto();
  await home.search('ring');
  await expect(page.locator('.product-grid')).toContainText(/ring/i);
  await home.search('soap');
  await expect(page.getByText('No products were found')).toBeVisible(); 

});
