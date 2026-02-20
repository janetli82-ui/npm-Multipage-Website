const menu = document.querySelector(".menu");
menu.addEventListener("click", (e) => {
  if(e.target.tagName === "A"){
    const active = document.querySelector(".active");
    if(active) active.classList.remove("active");
    e.target.classList.add("active");
  }
});

// external library swiper js
var swiper = new Swiper(".mySwiper", {
    effect: "coverflow",
    grabCursor: true,
    centeredSlides: true,
    slidesPerView: "auto",
    coverflowEffect: {
        rotate: 50,
        stretch: 0,
        depth: 100,
        modifier: 1,
        slideShadows: true,
    },
    pagination: {
        el: ".swiper-pagination",
    },
});
  
 