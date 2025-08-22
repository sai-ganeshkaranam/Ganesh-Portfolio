const para = document.getElementById("changingPara");

const messages = [
  "'Electrical & Electronics Engineer'",
  "'NSS Cadet'",
  "'Video Editor'",
  "'Film Maker'",
  "'Designer'",
  "'Artist'"
  
];

let index = 0;

setInterval(() => {
  index = (index + 1) % messages.length;
  para.style.opacity = 0;

  setTimeout(() => {
    para.textContent = messages[index];
    para.style.opacity = 1;
  }, 500);
}, 3000); // Changes every 3 seconds\

function scrollToSection() {
  // 1. Get the target element by its ID
  const targetElement = document.getElementById('section');

  // 2. Use the scrollIntoView() method
  targetElement.scrollIntoView({
    behavior: 'smooth', // This makes the scroll animated
    block: 'start'      // This aligns the top of the element with the top of the viewport
  });
}
function scrollToSection2() {
  // 1. Get the target element by its ID
  const targetElement = document.getElementById('section2');

  // 2. Use the scrollIntoView() method
  targetElement.scrollIntoView({
    behavior: 'smooth', // This makes the scroll animated
    block: 'start'      // This aligns the top of the element with the top of the viewport
  });
}
function  scrollup() {
  // 1. Get the target element by its ID
  const targetElement = document.getElementById('up');

  // 2. Use the scrollIntoView() method
  targetElement.scrollIntoView({
    behavior: 'smooth', // This makes the scroll animated
    block: 'start'      // This aligns the top of the element with the top of the viewport
  });
}