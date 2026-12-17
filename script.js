  // Custom Cursor Logic - more organic, less mechanical
  const cursor = document.querySelector('.cursor');
  const follower = document.querySelector('.cursor-follower');

  // Natural mouse-following with subtle easing
  document.addEventListener('mousemove', (e) => {
      const targetX = e.clientX;
      const targetY = e.clientY;

      cursor.style.left = targetX + 'px';
      cursor.style.top = targetY + 'px';

      setTimeout(() => {
          follower.style.left = targetX + 'px';
          follower.style.top = targetY + 'px';
      }, 10 + Math.random() * 10);
  });

  cursor.style.transition = 'transform 0.08s ease-out, border-color 0.15s ease';
  follower.style.transition = 'transform 0.12s ease-out';

  // Make cursor breathe slightly when idle
  let mouseIsMoving = true;
  let lastMoveTime = Date.now();
  document.addEventListener('mousemove', () => {
      mouseIsMoving = true;
      lastMoveTime = Date.now();
  });

  setInterval(() => {
      if (!mouseIsMoving && Math.random() > 0.7) {
          const pulse = 0.5 + Math.random() * 0.3;
          cursor.style.transform = `scale(${pulse})`;
      }
  }, 200);

  // Scroll Reveal Logic - staggered, organic timing
  const reveals = document.querySelectorAll('.reveal');
  const revealOptions = {
      threshold: 0.15,
      rootMargin: "0px 0px -30px 0px"
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
              const delay = index * 100 + Math.random() * 50;
              setTimeout(() => {
                  entry.target.classList.add('active');
              }, delay);
              observer.unobserve(entry.target);
          }
      });
  }, revealOptions);

  reveals.forEach(reveal => {
      revealObserver.observe(reveal);
  });

  // Gentle reveal on load - not all at once
  window.addEventListener('load', () => {
      const allReveals = document.querySelectorAll('.reveal');
      allReveals.forEach((reveal, i) => {
          setTimeout(() => {
              reveal.classList.add('active');
          }, 200 + i * 150);
      });
  });

  // Interactive Network Background - more organic canvas
  const canvas = document.getElementById('bg-canvas');
  const ctx = canvas.getContext('2d');

  let particles = [];
  const minParticleCount = 40;
  const maxParticleCount = 80;
  const connectionDistance = 120;
  const mouse = { x: null, y: null, radius: 120 };

  window.addEventListener('resize', () => {
      initCanvas();
  });

  window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
  });

  function initCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      particleCount = Math.floor(
          Math.random() * (maxParticleCount - minParticleCount + 1) + minParticleCount
      );

      particles = [];
      for (let i = 0; i < particleCount; i++) {
          particles.push(new Particle());
      }
  }

  class Particle {
      constructor() {
          this.x = Math.random() * canvas.width;
          this.y = Math.random() * canvas.height;
          this.size = Math.random() * 2.5 + 0.5;
          const speedVariation = Math.random() * 0.3 + 0.1;
          this.speedX = (Math.random() - 0.5) * speedVariation;
          this.speedY = (Math.random() - 0.5) * speedVariation;
          this.color = `rgba(59, 130, 246, ${0.3 + Math.random() * 0.2})`;
      }

      update() {
          this.x += this.speedX;
          this.y += this.speedY;

          if (this.x > canvas.width + 50) this.x = -50;
          else if (this.x < -50) this.x = canvas.width + 50;
          if (this.y > canvas.height + 50) this.y = -50;
          else if (this.y < -50) this.y = canvas.height + 50;
      }

      draw() {
          ctx.fillStyle = this.color;
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
          ctx.fill();
      }
  }

  function connect() {
      for (let a = 0; a < particles.length; a++) {
          for (let b = a + 1; b < particles.length; b++) {
              let dx = particles[a].x - particles[b].x;
              let dy = particles[a].y - particles[b].y;
              let distance = Math.sqrt(dx * dx + dy * dy);

              if (distance < connectionDistance) {
                  let opacity = 0.1 + (1 - distance / connectionDistance) * 0.1;
                  ctx.strokeStyle = `rgba(59, 130, 246, ${opacity})`;
                  ctx.lineWidth = 0.5 + Math.random() * 0.5;
                  ctx.beginPath();
                  ctx.moveTo(particles[a].x, particles[a].y);
                  ctx.lineTo(particles[b].x, particles[b].y);
                  ctx.stroke();
              }
          }

          if (mouse.x !== null && mouse.y !== null) {
              let dx = particles[a].x - mouse.x;
              let dy = particles[a].y - mouse.y;
              let distance = Math.sqrt(dx * dx + dy * dy);
              if (distance < mouse.radius) {
                  let opacity = 0.15 + (1 - distance / mouse.radius) * 0.25;
                  ctx.strokeStyle = `rgba(34, 211, 238, ${opacity * 0.3})`;
                  ctx.lineWidth = 0.5;
                  ctx.beginPath();
                  ctx.moveTo(particles[a].x, particles[a].y);
                  ctx.lineTo(mouse.x, mouse.y);
                  ctx.stroke();
              }
          }
      }
  }

  function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
          p.update();
          p.draw();
      });
      connect();
      requestAnimationFrame(animate);
  }

  initCanvas();
  animate();

  // Magnetic Buttons Effect - more natural interaction
  const btns = document.querySelectorAll('.btn');
  btns.forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
          const position = btn.getBoundingClientRect();
          const x = e.pageX - position.left - position.width / 2;
          const y = e.pageY - position.top - position.height / 2;

          const moveX = x * (0.15 + Math.random() * 0.1);
          const moveY = y * (0.15 + Math.random() * 0.1);

          btn.style.transform = `translate(${moveX}px, ${moveY}px)`;
      });

      btn.addEventListener('mouseout', () => {
          btn.style.transform = 'translate(0px, 0px)';
      });

      btn.addEventListener('mouseenter', () => {
          btn.style.transform = 'scale(1.02)';
          btn.style.boxShadow = '0 8px 25px rgba(59, 130, 246, 0.4)';
      });

      btn.addEventListener('mouseleave', () => {
          btn.style.transform = 'scale(1)';
          btn.style.boxShadow = '';
      });
  });
