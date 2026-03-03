console.log(`hello`);

let menuBtn = document.querySelector(".menu-btn")
let menu = document.querySelector(".items")

menuBtn.addEventListener("click", function(event){
    event.preventDefault();
    menu.classList.toggle("active")
})