const cube = document.getElementById('cube');

let xRotation = 0;
let yRotation = 0;
let isDragging = false;
let previousX, previousY;
let autoSpin = true;

// Mouse Events
document.addEventListener('mousedown', (e) => {
  isDragging = true;
  autoSpin = false;
  previousX = e.clientX;
  previousY = e.clientY;
});

document.addEventListener('mousemove', (e) => {
  if (!isDragging) return;
  const deltaX = e.clientX - previousX;
  const deltaY = e.clientY - previousY;
  yRotation += deltaX * 0.5;
  xRotation -= deltaY * 0.5;
  cube.style.transform = `rotateX(${xRotation}deg) rotateY(${yRotation}deg)`;
  previousX = e.clientX;
  previousY = e.clientY;
});

document.addEventListener('mouseup', () => {
  isDragging = false;
  autoSpin = true;
});

// Touch Events for Mobile
document.addEventListener('touchstart', (e) => {
  isDragging = true;
  autoSpin = false;
  previousX = e.touches[0].clientX;
  previousY = e.touches[0].clientY;
});

document.addEventListener('touchmove', (e) => {
  if (!isDragging) return;
  const deltaX = e.touches[0].clientX - previousX;
  const deltaY = e.touches[0].clientY - previousY;
  yRotation += deltaX * 0.5;
  xRotation -= deltaY * 0.5;
  cube.style.transform = `rotateX(${xRotation}deg) rotateY(${yRotation}deg)`;
  previousX = e.touches[0].clientX;
  previousY = e.touches[0].clientY;
});

document.addEventListener('touchend', () => {
  isDragging = false;
  autoSpin = true;
});

// Auto Spin Animation
function animateCube() {
  if (autoSpin && !isDragging) {
    xRotation += 0.2;
    yRotation += 0.2;
    cube.style.transform = `rotateX(${xRotation}deg) rotateY(${yRotation}deg)`;
  }
  requestAnimationFrame(animateCube);
}

animateCube();
