// console.log("subash");

const user=document.querySelector("#user")
const save=document.querySelector("#save")
const see=document.querySelector("#see")
const clear=document.querySelector("#clear")
const res=document.querySelector("#res")
   const pass=document.querySelector("#pass")
save.addEventListener("click",()=>{
 const userName=user.value.trim()
 const passq=pass.value
  if(userName === "")
    alert("enter a userinput")
  localStorage.setItem("username",userName)
  localStorage.setItem("pass",passq)
// console.log(userName);
 user.value=""
 pass.value=""
})


see.addEventListener("click",()=>{
    const see=localStorage.getItem("username")
    res.innerText=see;
})


clear.addEventListener("click",()=>{
    localStorage.removeItem("username")
    localStorage.removeItem("pass")
})