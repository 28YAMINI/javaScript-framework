// function billCaluclator(productName, price, quantity, platformFee=10){
//     return price * quantity + platformFee;

// }
// billCaluclator("Mobile", 12000, 3);
// let totalBill = billCaluclator("Mobile", 12000, 3);
// console.log(totalBill)

// function studentsMarksCalculation(maths, science, social){
//     let add, avg;
//     add = maths + science + social;
//     avg = add/3;
//     return {add, avg};
// }
// let {add, avg} = studentsMarksCalculation(50, 70, 90);
// console.log(`add ${add} avg${avg}`)

function converter(){
    let dollar = document.getElementById("dollar").value;
    let inrValue = dollar * 95.78;
    document.getElementById("inr").value = inrValue.toFixed(2);
}

