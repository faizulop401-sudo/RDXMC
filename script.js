let selectedRank = "";
let price = 0;

function toggleMenu(){
  let d = document.getElementById("dropdown");
  d.style.display = d.style.display==="block"?"none":"block";
}

function showRules(){
  document.getElementById("rulesBox").style.display="block";
}

function closeRules(){
  document.getElementById("rulesBox").style.display="none";
}

function buyRank(rank,p){
  selectedRank = rank;
  price = p;
  document.getElementById("popup").style.display="block";
  document.getElementById("rankTitle").innerText = rank + " - " + p + " BDT";
}

function closePopup(){
  document.getElementById("popup").style.display="none";
}

function payment(type){
  let name = document.getElementById("username").value;
  if(!name){
    alert("Enter your name");
    return;
  }

  document.getElementById("paymentBox").style.display="block";

  if(type==="paypal"){
    document.getElementById("paymentText").innerText="Coming Soon";
    document.getElementById("number").innerText="";
  } else {
    document.getElementById("paymentText").innerText=
    "Buy "+selectedRank+" for "+price+" BDT";
    document.getElementById("number").innerText="Send to: 01715145193";
  }
}

function confirmPayment(){
  let name = document.getElementById("username").value;
  let coupon = document.getElementById("coupon").value;
  let code = document.getElementById("code").value;

  if(!code){
    alert("Enter payment code");
    return;
  }

  let mail = `mailto:faigamingyt7@gmail.com?subject=RDXMC Purchase&body=
Name:${name}
Rank:${selectedRank}
Code:${code}
Coupon:${coupon}`;

  window.location.href = mail;
}