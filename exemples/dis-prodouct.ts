let productPrice:number=15000000;
let discountPercentage:number=20;
let DiscountStatus:boolean=true;

let fainalPrice;

if(DiscountStatus===true){

    fainalPrice=productPrice-(productPrice*discountPercentage)/100;

}else{
    fainalPrice=productPrice
}

console.log(`your applied discount ${fainalPrice} toman`);
