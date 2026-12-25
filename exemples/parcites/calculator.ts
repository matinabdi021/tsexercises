let number1:number=23;
let op:string='*/+-'
let number2:number=23;
let fainal;
if(op.includes('*')){
fainal=number1*number2
    console.log(`${fainal}`);
    
}
else if(op.includes('/')){
fainal=number1/number2
    console.log(`${fainal}`);
    
}
else if(op.includes('+')){
fainal=number1+number2
    console.log(`${fainal}`);
    
}
else if(op.includes('-')){
fainal=number1-number2
    console.log(`Result:${fainal}`);
    
}else{
    console.log('undifind operytor');
    
}

