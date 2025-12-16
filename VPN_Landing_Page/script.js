let burger = document.querySelector('.burger')
let nav = document.querySelector('.nav')

burger.addEventListener('click',()=>{
    burger.classList.toggle('fa-xmark')
    nav.classList.toggle('mobile-menu-active')
})