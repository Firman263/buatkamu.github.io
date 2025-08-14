const title = document.querySelector('.title')
const text = `I Have Something`.split('')

// Create container for better responsive layout
title.style.display = 'flex'
title.style.flexWrap = 'wrap'
title.style.justifyContent = 'center'
title.style.gap = '0.5rem'

for (let index = 0; index < text.length; index++) {
  if (text[index] !== ' ') {
    title.innerHTML += `<span>${text[index]}</span>`
  } else {
    title.innerHTML += `<span style='width: 1rem'></span>`
  }
}

const textElements = document.querySelectorAll('.title span');
textElements.forEach((element) => {
  const randomDelay = Math.random() * 7;
  element.style.animationDelay = `${randomDelay}s`;
});

// ...existing code...

const texts = [
  "Happy birthday ",
  "to my beautiful darling",
  "You deserve the world",
  "and I will always love you",
  "You never gave up on me",
  "and for that",
  "I am forever grateful",
  "grateful to have a ",
  "girlfriend like you",
];

let idx = 0;
const titleEl = document.querySelector('.title');

function changeTitle() {
  titleEl.textContent = texts[idx];
  idx = (idx + 1) % texts.length;
}

changeTitle(); // set initial text
setInterval(changeTitle, 2000); // change every 2 seconds

// ...existing code...