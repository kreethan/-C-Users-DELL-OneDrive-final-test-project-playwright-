module.exports=

{ 
itemBox:'.item-box', 
addToCartBtn:'input[value="Add to cart"]',
qty:'input[id$="_EnteredQuantity"]', 
addToCartDetail:'input[id^="add-to-cart-button"]',
notification:'#bar-notification', 
productLink:(n)=>`a:has-text("${n}")` 

};