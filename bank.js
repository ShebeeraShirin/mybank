function register(){
    let acno=document.getElementById("acno").value
    let uname=document.getElementById("uname").value
    let pswd=document.getElementById("pswd").value

    console.log(acno,uname,pswd);

    accountDetails={
        acno,
        uname,
        pswd,
        balance:0
    }
    if(acno in localStorage ){
        alert ("User already registered")
    }
    else{
        localStorage.setItem(acno, JSON.stringify(accountDetails))
        alert("Registration successful")
        window.location="/login.html"
    }
    
    
}
function goregister(){
    window.location.href = "Register.html";
}

function login(){
        let acno=document.getElementById("acno").value
        let pswd=document.getElementById("pswd").value
        console.log(acno,pswd);

        if(localStorage.getItem(acno)){
           let accountDetails=JSON.parse(localStorage.getItem(acno));
            if(pswd==accountDetails.pswd){
                alert("login successful")
                window.location="/home.html"
            }else{
                alert("incorrect password")
            }
        }else{
            alert("invalid account number")
        }
        
        

}
//deposite
let depositBalance = 0;

    function deposit(){
        let amount=parseFloat(document.getElementById("amount").value);
        let account=document.getElementById("account").value;
        let balanceDiv =document.getElementById("balanceBox");

        if(!isNaN(amount)&& amount>0 && account){
                depositBalance += amount;
                balanceDiv.innerHTML=`
                <b>Current Balance</b>:${depositBalance}`;
                alert("Your Amount is Successfully Added");
        }
        else{
            alert("value cannot be empty or negative");
        }
    }


    //withdraw
    function withdraw() {
    let amnt = parseFloat(document.getElementById("amnt").value);
    let acno = document.getElementById("acno").value;
    let balancedisplay = document.getElementById("balancedisplay");

    if (isNaN(amnt) || amnt <= 0) {
        alert("Please enter a valid amount");
        return;
    }
    if (!acno) {
        alert("Please enter account number");
        return;
    }

    if (amnt <= depositBalance) {
        alert(`Current balance before withdrawal: ${depositBalance}`);
        depositBalance -= amnt;
        alert(`After withdrawal balance: ${depositBalance}`);

        balancedisplay.innerHTML = `<b>Current Balance</b>: ${depositBalance}`;
        alert("Your amount has been successfully withdrawn");
    } else {
        alert("Insufficient funds");
    }
}

function layout(){
    localStorage.clear()
    window.location="login.html"
}

