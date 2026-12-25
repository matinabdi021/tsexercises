let temperature:number=30;
let issunny:boolean=true;

let israiny:boolean=false;
if(temperature<30 && issunny){
    console.log('هوا  افتابی و مناسب برای پیاده روی');
    
}else if(temperature>30 && israiny){
    console.log('هوا بارانی است با خود چتر ببرید');
    
}else{
    console.log('هوا نامناسب است');
    
}