"use strict";

// start navbar ------------------
let SideCollapse = document.querySelector("#navbarSideCollapse");
let offcanvas = document.querySelector(".offcanvas-collapse");

SideCollapse.addEventListener(`click`, function () {
  offcanvas.classList.toggle("open");
});

// --------------------------------------------------------------------

let SideNav = document.querySelector(".header .icon-menu");
let linkItem = document.querySelector(".nav-link-item");
SideNav.addEventListener(`click`, function () {
  linkItem.classList.toggle("show-nav");
  document.body.classList.toggle("icon-body");
});

// --------------------------------------------------------------------

let NavItem = document.querySelector(".nav-link-item");
window.addEventListener(`scroll`, function () {
  if (this.scrollY >= 150) {
    NavItem.classList.add("show-nav");
    document.body.classList.add("icon-body");
  }
});
// End navbar ------------------

// start carousel ------------
$(`document`).ready(() => {
  $(".carousel-header .owl-carousel").owlCarousel({
    loop: true,
    margin: 10,
    stagePadding: 120,
    autoplay: true,
    nav: false,
    responsive: {
      0: {
        items: 1,
        stagePadding: false,
      },
      600: {
        items: 1,
      },
      1000: {
        nav: true,
        items: 1,
      },
    },
  });

  $(".carousel-card .owl-carousel").owlCarousel({
    loop: true,
    margin: 10,
    autoplay: true,
    nav: true,
    dots: false,
    navText: ['<button class="slide-arrow prev-arrow"><i class="fa-solid fa-angle-left"></i></button>', '<button class="slide-arrow prev-arrow"><i class="fa-solid fa-angle-right"></i></button>'],
    responsive: {
      0: {
        items: 2,
        stagePadding: false,
      },
      600: {
        items: 3,
      },
      1000: {
        nav: true,
        items: 5,
      },
    },
  });

  $(".brands .owl-carousel").owlCarousel({
    loop: true,
    margin: 10,
    autoplay: true,
    nav: false,
    dots: false,
    responsive: {
      0: {
        items: 3,
      },
      600: {
        items: 6,
      },
      1000: {
        nav: true,
        items: 8,
      },
    },
  });
  // End carousel ------------

  // start Zoom Img Effect -------------
  $(".img-preview")
    .on("mouseover", function () {
      $(this)
        .children(".img_producto")
        .css({ transform: "scale(" + $(this).attr("data-scale") + ")" });
    })
    .on("mouseout", function () {
      $(this).children(".img_producto").css({ transform: "scale(1)" });
    })
    .on("mousemove", function (e) {
      $(this)
        .children(".img_producto")
        .css({
          "transform-origin": ((e.pageX - $(this).offset().left) / $(this).width()) * 100 + "% " + ((e.pageY - $(this).offset().top) / $(this).height()) * 100 + "%",
        });
    });
  // End Zoom Img Effect -------------
});

// --------------------------------------------------------------
