const container = document.getElementById("theme");
const buttonDark = document.querySelector(".darkBtn");

buttonDark.addEventListener("click",()=>{
    document.body.classList.toggle("dark");
})



const buttonMenu = document.querySelector(".menuBtn");
const menuBox = document.querySelector(".item-menu");

buttonMenu.addEventListener("click",()=>{
    menuBox.classList.toggle("active");
})