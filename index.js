const btnEl=document.querySelector(".btn");
const inputEl=document.getElementById("input");
const copyiconEl=document.querySelector(".fa-copy")
const alertcontainerEl=document.querySelector(".alert-container")
copyiconEl.addEventListener("click", ()=>{
    copypassword()
})
btnEl.addEventListener("click", ()=>{
    createpassword()
})
copyiconEl.addEventListener("click",()=>{
    copypassword()
    if(inputEl.value){
        alertcontainerEl.classList.remove("active");
    }
    setTimeout(()=>{
        alertcontainerEl.classList.add("active");
    },2000)
})
function createpassword(){
    const chars="ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890!@#$%^&*()abcdefghijklmnopqrstuvwxyz";
    const passwordlength=14;
    let password="";
    for (let index = 0; index <passwordlength; index++) {
        const randomnum=Math.floor(Math.random()*chars.length);
        password+=chars.substring(randomnum,randomnum+1);
        alertcontainerEl.innertext=password+"copied!";
    }
    inputEl.value=password;
}
function copypassword(){
    inputEl.select();
    inputEl.setselectionrange(0,9999);
    navigator.clipboard.writeText(inputEl.value);
}