/* script.js
   Main interactivity: loader, typing, reveal on scroll, particles, navbar toggle, progress bars
*/

// Wait for DOM
document.addEventListener('DOMContentLoaded', function(){
  // Basic elements
  const loader = document.getElementById('loader');
  const typedEl = document.getElementById('typed');
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');
  const scrollTopBtn = document.getElementById('scrollTop');

  // Hide loader after small delay
  setTimeout(()=>{
    if(loader) loader.style.display = 'none';
  }, 800);

  // Simple typing animation (rotating titles)
  const roles = ['Backend Developer','Full Stack Developer','Software Engineer'];
  let roleIndex = 0; let charIndex = 0; let typing = true;

  function typeRole(){
    const current = roles[roleIndex];
    if(typing){
      typedEl.textContent = current.slice(0,charIndex+1);
      charIndex++;
      if(charIndex === current.length){ typing = false; setTimeout(typeRole,900); return }
    } else {
      typedEl.textContent = current.slice(0,charIndex-1);
      charIndex--;
      if(charIndex === 0){ typing = true; roleIndex = (roleIndex+1) % roles.length }
    }
    setTimeout(typeRole, typing ? 90 : 40);
  }
  if(typedEl) typeRole();

  // Navbar toggle for small screens
  navToggle && navToggle.addEventListener('click', ()=>{
    navLinks.classList.toggle('open');
  });

  // Header fixed on scroll: add/remove 'scrolled' class
  const header = document.querySelector('.site-header');
  function updateHeaderScrolled(){
    if(window.scrollY > 80) header && header.classList.add('scrolled'); else header && header.classList.remove('scrolled');
  }
  updateHeaderScrolled();
  window.addEventListener('scroll', updateHeaderScrolled);

  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      const href = this.getAttribute('href');
      if(href.length>1){
        e.preventDefault();
        document.querySelector(href).scrollIntoView({behavior:'smooth',block:'start'});
        if(navLinks.classList.contains('open')) navLinks.classList.remove('open');
      }
    });
  });

  // Scroll reveal
  const reveals = document.querySelectorAll('.reveal');
  function revealOnScroll(){
    const trigger = window.innerHeight * 0.88;
    reveals.forEach(el=>{
      const top = el.getBoundingClientRect().top;
      if(top < trigger) el.classList.add('visible');
    });
  }
  revealOnScroll();
  window.addEventListener('scroll', revealOnScroll);

  // Progress bars animation
  document.querySelectorAll('.bar').forEach(bar=>{
    const pct = bar.dataset.percent || 0;
    setTimeout(()=>{ bar.style.width = pct + '%'; }, 600);
  });

  // Scroll to top button
  window.addEventListener('scroll', ()=>{
    if(window.scrollY > 400) scrollTopBtn.style.display = 'block'; else scrollTopBtn.style.display = 'none';
  });
  scrollTopBtn.addEventListener('click', ()=> window.scrollTo({top:0,behavior:'smooth'}));

  // Contact form submission handler
  const form = document.getElementById('contact-form');
  if(form){
    form.addEventListener('submit', async (e)=>{
      e.preventDefault();
      const submitButton = form.querySelector('button[type="submit"]');
      const originalText = submitButton ? submitButton.textContent : 'Sending...';
      if(submitButton){
        submitButton.textContent = 'Sending...';
        submitButton.disabled = true;
      }
      const formData = new FormData(form);
      const endpoint = form.action;
      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          body: formData,
          headers: {
            'Accept': 'application/json'
          }
        });
        if(response.ok){
          alert('Message sent successfully. Thank you!');
          form.reset();
        } else {
          const errorData = await response.json();
          alert('Message failed to send. ' + (errorData.error || response.statusText));
        }
      } catch(error){
        alert('Unable to send message. Please try again later or email directly.');
      }
      if(submitButton){
        submitButton.textContent = originalText;
        submitButton.disabled = false;
      }
    });
  }

  // Simple particles background (lightweight)
  const canvas = document.getElementById('particles-canvas');
  if(canvas){
    const ctx = canvas.getContext('2d');
    let W = canvas.width = window.innerWidth;
    let H = canvas.height = window.innerHeight;
    window.addEventListener('resize', ()=>{ W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight });

    const particles = [];
    const PARTICLE_COUNT = Math.max(30, Math.floor(W/40));
    for(let i=0;i<PARTICLE_COUNT;i++){
      particles.push({x:Math.random()*W,y:Math.random()*H, r:Math.random()*2+0.6, vx:(Math.random()-0.5)/2, vy:(Math.random()-0.5)/2});
    }
    function render(){
      ctx.clearRect(0,0,W,H);
      for(const p of particles){
        p.x += p.vx; p.y += p.vy;
        if(p.x<0) p.x = W; if(p.x>W) p.x = 0; if(p.y<0) p.y = H; if(p.y>H) p.y = 0;
        ctx.beginPath(); ctx.fillStyle = 'rgba(108,99,255,0.14)'; ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fill();
      }
      requestAnimationFrame(render);
    }
    render();
  }

});
