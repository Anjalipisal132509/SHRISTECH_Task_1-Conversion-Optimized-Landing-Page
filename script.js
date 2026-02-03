// Back to Top Button
const backToTop = document.getElementById('backToTop');

window.onscroll = function() {
  if(document.body.scrollTop > 200 || document.documentElement.scrollTop > 200){
    backToTop.style.display = "block";
  } else {
    backToTop.style.display = "none";
  }
}

backToTop.addEventListener('click', () => {
  window.scrollTo({top:0, behavior:'smooth'});
});

// Simple text animation
const animateText = document.querySelector('.animate-text');
let text = animateText.innerText;
animateText.innerText = '';

let index = 0;
function typeEffect() {
  if(index < text.length){
    animateText.innerHTML += text.charAt(index);
    index++;
    setTimeout(typeEffect, 100);
  }
}
typeEffect();
