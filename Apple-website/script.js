let nav_links = document.querySelector(".nav-links")
let toogle = document.querySelector(".burger")
let close_mobile_nav = document.querySelector(".close-mobile-menu")

toogle.addEventListener('click', () => {
    nav_links.style.transform = 'translateX(0)';
});

close_mobile_nav.addEventListener('click', () => {
    nav_links.style.transform = 'translateX(-100%)';
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 480) {
    nav_links.style.transform = 'none';
  }else {
    nav_links.style.transform = 'translateX(-100%)';
  }
});

// let phone1 = document.getElementById('phone1')
// let phone2 = document.getElementById('phone2')
// let phone3 = document.getElementById('phone3')
// let hero_img = document.querySelector('.hero_img')

// const images = [
//     "/images/image1.png",
//     "/images/image2.png",
//     "/images/image3.png"
// ];
// phone1.addEventListener('click',()=>{
//     hero_img.src=images[0];
//     document.body.style.backgroundColor = 'white';

// })
// phone2.addEventListener('click',()=>{
//     hero_img.src=images[1];
//     document.body.style.backgroundColor = 'rgba(224, 218, 164, 0.81)';
// })
// phone3.addEventListener('click',()=>{
//     hero_img.src=images[2];
//     document.body.style.backgroundColor = 'rgba(0, 0, 0, 0.25)';
// })

function changerImg(img){
  document.querySelector('.phone').src=img;
}
function changerbg(couleur){
  document.querySelector('body').style.background = couleur;
}