function checkVote(){
    let age = Number(document.getElementById("age").value);
    if(age >= 18){
        document.getElementById("result").innerHTML = "You are Eligible to Vote";    
    }
    else{
        document.getElementById("result").innerHTML = "You are not Eligible to Vote";
    }
}    