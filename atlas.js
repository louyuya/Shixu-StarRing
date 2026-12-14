const paintings = [...document.querySelectorAll('.paintings img')];
const thumbs = [...document.querySelectorAll('.thumb')];
const caption = document.querySelector('#place');
const viewer = document.querySelector('dialog');
let current = 0;

function pick(position) {
  current = (position + thumbs.length) % thumbs.length;
  thumbs.forEach((button, index) => {
    const shown = index === current;
    button.setAttribute('aria-pressed', String(shown));
    paintings[index].classList.toggle('active', shown);
    paintings[index].setAttribute('aria-hidden', String(!shown));
  });
  document.querySelector('.plate b').textContent = String(current + 1).padStart(2, '0');
  caption.textContent = thumbs[current].getAttribute('aria-label');
  if (viewer.open) displayFull();
}

function displayFull() {
  const image = viewer.querySelector('img');
  image.src = paintings[current].src;
  image.alt = paintings[current].alt;
  viewer.querySelector('strong').textContent = caption.textContent;
}

thumbs.forEach((button, i) => button.addEventListener('click', () => pick(i)));
document.querySelector('.back').addEventListener('click', () => pick(current - 1));
document.querySelector('.forward').addEventListener('click', () => pick(current + 1));
document.querySelector('.expand').addEventListener('click', () => {
  displayFull();
  viewer.showModal();
});
document.addEventListener('keydown', event => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (!viewer.open && document.querySelector('.atlas').getBoundingClientRect().bottom < innerHeight / 2) return;
  if (event.key === 'ArrowRight') pick(current + 1);
  if (event.key === 'ArrowLeft') pick(current - 1);
});
