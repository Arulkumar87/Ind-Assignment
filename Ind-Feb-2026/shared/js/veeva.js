// function gotoSlide(slideName) {
//     com.veeva.clm.gotoSlide(slideName + '.html');
// }  



function gotoSlide(slideName) {
    if (typeof com !== "undefined" && com.veeva && com.veeva.clm) {
      com.veeva.clm.gotoSlide(slideName + ".html");
    }
    else {
      window.location.href = slideName + ".html";
    }
}

document.addEventListener('DOMContentLoaded', function () {

  var nav = document.querySelector('.nav-center');
  if (!nav) return;

  var slide = document.body.getAttribute('data-slide') || '1';

  var menus = document.querySelectorAll('.nav-center .menu');

  menus.forEach(function (menu) {
    menu.classList.remove('active');

    if (menu.getAttribute('data-menu') === slide) {
      menu.classList.add('active');
    }
  });

});