const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    });
  });
}

// Cube: slow idle rotation, direct pointer/touch drag, momentum on release,
// then a gentle automatic rotation resumes. No external libraries required.
const cube = document.querySelector('.cube');
if (cube) {
  let rotateX = -28;
  let rotateY = 38;
  let pointerId = null;
  let lastX = 0;
  let lastY = 0;
  let velocityX = 0;
  let velocityY = 0;
  let lastMoveTime = 0;
  let lastFrame = performance.now();
  let idle = true;
  let resumeAt = 0;
  let hoverX = 0;
  let hoverY = 0;

  cube.style.transform = `translateZ(0) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

  cube.addEventListener('pointerdown', (event) => {
    pointerId = event.pointerId;
    lastX = event.clientX;
    lastY = event.clientY;
    lastMoveTime = performance.now();
    velocityX = velocityY = 0;
    idle = false;
    cube.classList.add('is-dragging');
    cube.setPointerCapture(pointerId);
    event.preventDefault();
  });

  cube.addEventListener('pointermove', (event) => {
    if (pointerId !== event.pointerId) {
      if (event.pointerType === 'mouse' && !pointerId) {
        const rect = cube.getBoundingClientRect();
        hoverX = ((event.clientX - rect.left) / rect.width - 0.5) * 5;
        hoverY = ((event.clientY - rect.top) / rect.height - 0.5) * 5;
      }
      return;
    }
    const now = performance.now();
    const deltaX = event.clientX - lastX;
    const deltaY = event.clientY - lastY;
    const elapsed = Math.max(8, now - lastMoveTime);
    rotateY += deltaX * 0.85;
    rotateX -= deltaY * 0.85;
    velocityX = (deltaX * 0.85) / elapsed * 16;
    velocityY = (-deltaY * 0.85) / elapsed * 16;
    lastX = event.clientX;
    lastY = event.clientY;
    lastMoveTime = now;
    cube.style.transform = `translateZ(0) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  function endDrag(event) {
    if (pointerId !== event.pointerId) return;
    pointerId = null;
    cube.classList.remove('is-dragging');
    resumeAt = performance.now() + 1800; // brief glide, then idle rotation
    if (cube.hasPointerCapture(event.pointerId)) cube.releasePointerCapture(event.pointerId);
  }
  cube.addEventListener('pointerup', endDrag);
  cube.addEventListener('pointercancel', endDrag);
  cube.addEventListener('pointerleave', () => { hoverX = hoverY = 0; });

  function animate(now) {
    const dt = Math.min(40, now - lastFrame);
    lastFrame = now;
    if (pointerId === null) {
      if (now < resumeAt) {
        rotateY += velocityX * (dt / 16);
        rotateX += velocityY * (dt / 16);
        const friction = Math.pow(0.94, dt / 16);
        velocityX *= friction;
        velocityY *= friction;
      } else {
        // Slow, continuous turn; tiny X drift gives a dimensional, floating feel.
        rotateY += 0.22 * (dt / 16);
        rotateX += 0.025 * (dt / 16);
      }
      cube.style.transform = `translateZ(0) rotateX(${rotateX + hoverY}deg) rotateY(${rotateY + hoverX}deg)`;
    }
    requestAnimationFrame(animate);
  }
  requestAnimationFrame(animate);
}
