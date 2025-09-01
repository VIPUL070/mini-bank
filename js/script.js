"use strict";

let user1 = {
    username: "Vipul",
    pin: 1234,
    movements: [500, 3750, -2500, 15000, -1250, -5000],
};

let user2 = {
    username: "Dhruv",
    pin: 5678,
    movements: [800, 1750, -500, 10000, -1950, -2000],
};

let date = document.getElementById("date")
let time = document.getElementById("time")
date.textContent = new Date().toDateString()
time.textContent = new Date().toLocaleTimeString()

let arrow = document.querySelector(".nav-arrow")
let main = document.querySelector(".main-container")
let userDetails = document.querySelector(".user-details")

let wlc = document.querySelector(".change-login")
let balanceAmount = document.querySelector(".balance-amount")

let moneyIn = document.querySelector(".positive")
let moneyOut = document.querySelector(".negative")
let currUser = null;

let loanBtn = document.querySelector(".loans")
let closeBtn = document.querySelector(".closing")
let transferBtn = document.querySelector(".trans")

let flag = true;
let sortBtn = document.querySelector(".sort-btn")

//Functions

function validateUser() {
    let userInput = document.querySelector(".user-input");
    let pass = document.querySelector(".user-pass");

    if (!userInput.value || !pass.value) {
        alert("Enter username and password");
        return null;
    }

    if (userInput.value == user1.username && pass.value == user1.pin) {
        currUser = user1;
    } else if (userInput.value == user2.username && pass.value == user2.pin) {
        currUser = user2;
    } else {
        alert("Invalid username or password");
        return null;
    }
    handleUser(currUser);
    updateUI(currUser);

    userInput.value = "";
    pass.value = "";

    return currUser;
}

function updateUI(user){
    displayBalance(user);
    inMoney(user);
    outMoney(user);
    displayTransaction(user)
}
function handleUser(user) {
    main.style.opacity = "1";
    userDetails.style.opacity = "0"
    userDetails.style.height = "0"
    wlc.textContent = `Welcome back , ${user.username}`
}

function displayBalance(user) {
    let init = 0;
    let balance = 0;
    balance = user.movements.reduce((acc, currVal) => {
        return acc + currVal
    }, init)

    balanceAmount.textContent = `$${balance}`;
    return balance;
}

function displayTransaction(user, sorted = false) {
    let transactionDetails = document.querySelector(".transaction-details");
    transactionDetails.innerHTML = "";
    
    let movements = sorted 
        ? user.movements.toSorted((a,b) => b-a)
        : [...user.movements].reverse();
    
    movements.forEach(amt => {
        let transactionItem = document.createElement("div");
        let td = document.createElement("div");
        let transactionType = document.createElement("div");
        let transactionDate = document.createElement("div");
        let transactionAmount = document.createElement("div");

        Object.assign(transactionItem, {className: "transaction-item"});
        Object.assign(td, {className: "td"});
        Object.assign(transactionType, {className: "transaction-type"});
        Object.assign(transactionDate, {className: "transaction-date"});
        Object.assign(transactionAmount, {className: "transaction-amount"});

        transactionAmount.textContent = `$${amt}`;
        
        if(amt > 0) {
            transactionType.textContent = "DEPOSIT";
            transactionType.style.color = "green";
        } else {
            transactionType.textContent = "WITHDRAW";
            transactionType.style.color = "red";
        }
        
        transactionDate.textContent = new Date().toDateString();
        Object.assign(transactionDate.style, {
            fontSize: "12px",
            color: "var(--text-muted)",
            marginTop: "2px"
        });

        td.append(transactionType, transactionDate);
        transactionItem.append(td, transactionAmount);
        transactionDetails.appendChild(transactionItem);
    });
}

function transfer(user) {
    let transferAmt = document.querySelector(".card-amount")
    let transferInput = document.querySelector(".card-input")
    let recipient = null;
    let balance = Number(balanceAmount.textContent);

    if(!transferAmt.value || transferAmt.value <= 0 || transferAmt.value > balance){
        return alert("Enter valid amount");
    }

    if(!transferInput.value || transferInput.value == user.username){
        return alert("Enter valid username");
    }
    
    if(transferInput.value == user1.username && user1 != user){
        recipient = user1
    }else if(transferInput.value == user2.username && user2 != user){
        recipient = user2
    }
    
    if(!recipient){
        return alert("No valid recipient")
    }

    user.movements.push(Number(-transferAmt.value));
    recipient.movements.push(Number(transferAmt.value));

    updateUI(user);

    transferAmt.value =""
    transferInput.value =""

}

function takeLoan(user) {
    let loanAmt = Number(document.querySelector(".loan-amount").value)
    if (!loanAmt || loanAmt <= 0) return alert("Enter a valid loan amount");

    user.movements.push(loanAmt);

    updateUI(user);
    
    document.querySelector(".loan-amount").value = "";
    
    return loanAmt;
}

function closeAcc(user) {
    let inputUser = document.querySelector(".close-input");
    let inputPass = document.querySelector(".close-pass")

    if(!inputUser.value && !inputPass.value){
         alert("Enter a username or password");
    }
    else if(inputUser.value == user.username && inputPass.value == user.pin){
    main.style.opacity = "0";
    userDetails.style.opacity = "1"
    userDetails.style.height = "auto"
    wlc.textContent = "Login to get started"

    }
    else{
         alert("Enter valid username or password");
    }

    inputPass.value = "";
    inputUser.value = "";

}

function inMoney(user){
    let creditMovement = user.movements.filter( (m) => m > 0);
    let credit = creditMovement.reduce((acc,val) => acc + val , 0)
    moneyIn.textContent = `$${credit}`
    return credit;
}

function outMoney(user){
    let debitMovement = user.movements.filter( (m) => m < 0).map((mo) => mo * (-1));
    let debit = debitMovement.reduce((acc,val) => acc + val , 0)
    moneyOut.textContent = `$${debit}`
    return debit;
}

let countdownInterval;
let currentSeconds = 5 * 60;

function updateDisplay() {
    const minutes = Math.floor(currentSeconds / 60);
    const seconds = currentSeconds % 60;
    
    document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
    document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
}

function countdown() {
    if (countdownInterval) {
        clearInterval(countdownInterval);
    }
    
    currentSeconds = 5 * 60;
    updateDisplay();
    
    countdownInterval = setInterval(() => {
        if (currentSeconds > 0) {
            currentSeconds--;
            updateDisplay(); 
        } else {
            main.style.opacity = "0";
            userDetails.style.opacity = "1"
            userDetails.style.height = "auto"
            wlc.textContent = "Login to get started"
            clearInterval(countdownInterval);
        }
    }, 1000);
}

//eventlistners

arrow.addEventListener("click", (e) => {
    e.preventDefault();
    validateUser();
    countdown();
})

document.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        e.preventDefault();
        validateUser();
        countdown();
    }
});

loanBtn.addEventListener("click" , (e) => {
    e.preventDefault();
    if(currUser){
    takeLoan(currUser)
    }
})

closeBtn.addEventListener("click" , (e) => {
    e.preventDefault();
    if(currUser){
        closeAcc(currUser);
    }
})

sortBtn.addEventListener("click" , (e) => {
    e.preventDefault();
    if(currUser && flag){
        displayTransaction(currUser,true);
        flag=false;
    }else{
        displayTransaction(currUser,false);
        flag=true;
    }
})

transferBtn.addEventListener("click" , (e) => {
    e.preventDefault();
    if(currUser){
        transfer(currUser);
    }
})













