function login(){
  let e = document.getElementById("email").value;
  let p = document.getElementById("pass").value;

  if(e==="faizulop404@gmail.com" && p==="faizullislam"){
    document.getElementById("login").style.display="none";
    document.getElementById("panel").style.display="block";
  } else {
    alert("Wrong login");
  }
}