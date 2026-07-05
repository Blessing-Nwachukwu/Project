//  const container = document.querySelector('.container');
// const registerBtn = document.querySelector('.register-btn');
// const loginBtn = document.querySelector('.login-Btn');

// registerBtn.addEventListener('click', () => {
//     container.classList.add('active');
// })

// loginBtn.addEventListener('click', () => {
//     container.classList.remove('active');
// })

// document.addEventListener('DOMContentLoaded', function(){

//     document.querySelector('#bgColor').onclick = function() {
//                  document.querySelector('#bgMode').style.background = '#000';

//          }

//      document.querySelector("#bgWhite").onclick = function () {
//                 document.querySelector("#bgMode").style.background = "#fcf9f9";

//             };

// });

//  document.addEventListener('DOMContentLoaded', function() {

//     document.querySelectorAll('button').forEach(function(button) {
//         button.onclick = function() {
//             document.querySelector(#bgMode).style.color = button.dataset.color;         }     })
//  })

// const navbarToggle = document.querySelector(".navbar-toggle");
// const navbarMenu = document.querySelector(".navbar-menu");

// navbarToggle.addEventListener("click", () => {
//   navbarToggle.classList.toggle("active");
//   navbarMenu.classList.toggle("active");
// });

function toggleMenu() {
  const navMenu = document.querySelector(".nav-menu");
  const menuIcon = document.getElementById("menuIcon");

  // Toggle the visibility class
  navMenu.classList.toggle("open");

  // Senior Pro-tip: Dynamically swap FontAwesome classes for a better UX!
  if (navMenu.classList.contains("open")) {
    menuIcon.classList.replace("fa-bars", "fa-xmark");
  } else {
    menuIcon.classList.replace("fa-xmark", "fa-bars");
  }
}