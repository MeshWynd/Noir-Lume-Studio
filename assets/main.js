// ============== NOIR & LUME — core interactions ==============

document.addEventListener('DOMContentLoaded', () => {

  /* ---- Loader ---- */
  const loader = document.getElementById('loader');
  if(loader){
    window.addEventListener('load', () => {
      setTimeout(()=> loader.classList.add('hide'), 700);
    });
    setTimeout(()=> loader.classList.add('hide'), 2200); // fallback
  }

  /* ---- Custom cursor ---- */
  const cursor = document.querySelector('.cursor');
  const dot = document.querySelector('.cursor-dot');
  if(cursor && dot && matchMedia('(hover:hover)').matches){
    let mx=0,my=0,cx=0,cy=0;
    window.addEventListener('mousemove', e=>{ mx=e.clientX; my=e.clientY; dot.style.left=mx+'px'; dot.style.top=my+'px'; });
    function loop(){ cx += (mx-cx)*0.18; cy += (my-cy)*0.18; cursor.style.left=cx+'px'; cursor.style.top=cy+'px'; requestAnimationFrame(loop); }
    loop();
    document.querySelectorAll('a,button,.m-item,input,select,textarea,.svc-card').forEach(el=>{
      el.addEventListener('mouseenter', ()=> cursor.classList.add('is-active'));
      el.addEventListener('mouseleave', ()=> cursor.classList.remove('is-active'));
    });
  }

  /* ---- Nav scroll state + mobile burger ---- */
  const nav = document.querySelector('.nav');
  window.addEventListener('scroll', ()=>{
    if(window.scrollY > 40) nav?.classList.add('scrolled'); else nav?.classList.remove('scrolled');
  });
  const burger = document.querySelector('.nav-burger');
  const links = document.querySelector('.nav-links');
  burger?.addEventListener('click', ()=> links.classList.toggle('open'));
  links?.querySelectorAll('a').forEach(a=> a.addEventListener('click', ()=> links.classList.remove('open')));

  /* ---- Scroll reveal ---- */
  const reveals = document.querySelectorAll('.reveal, .reveal-l, .reveal-r');
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
  }, {threshold:.15});
  reveals.forEach((el,i)=>{ el.style.setProperty('--i', i%6); io.observe(el); });

  /* ---- Animated counters ---- */
  const counters = document.querySelectorAll('.stat-num');
  const cio = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        const el = e.target;
        const target = parseInt(el.dataset.count,10);
        const suffix = el.dataset.suffix || '';
        let cur = 0; const dur = 1600; const start = performance.now();
        function tick(now){
          const p = Math.min((now-start)/dur,1);
          cur = Math.floor(p*target);
          el.textContent = cur + suffix;
          if(p<1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        cio.unobserve(el);
      }
    });
  }, {threshold:.4});
  counters.forEach(el=> cio.observe(el));

  /* ---- Testimonial slider ---- */
  const slides = document.querySelectorAll('.testi-slide');
  const dots = document.querySelectorAll('.testi-dots button');
  let ti = 0;
  function showSlide(i){
    slides.forEach(s=>s.classList.remove('active'));
    dots.forEach(d=>d.classList.remove('active'));
    slides[i]?.classList.add('active'); dots[i]?.classList.add('active'); ti=i;
  }
  if(slides.length){
    showSlide(0);
    dots.forEach((d,i)=> d.addEventListener('click', ()=> showSlide(i)));
    setInterval(()=> showSlide((ti+1)%slides.length), 5000);
  }

  /* ---- Theme toggle ---- */
  const themeBtn = document.querySelector('.theme-toggle');
  themeBtn?.addEventListener('click', ()=>{
    document.body.classList.toggle('light');
    const icon = themeBtn.querySelector('i');
    icon.className = document.body.classList.contains('light') ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
  });

  /* ---- Newsletter + booking form mock submit ---- */
  document.querySelectorAll('.nl-form').forEach(f=>{
    f.addEventListener('submit', e=>{ e.preventDefault(); const btn=f.querySelector('button'); const old=btn.textContent; btn.textContent='Subscribed ✓'; setTimeout(()=>btn.textContent=old,2400); f.reset(); });
  });

  const bookingForm = document.getElementById('bookingForm');
  bookingForm?.addEventListener('submit', e=>{
    e.preventDefault();
    bookingForm.style.display='none';
    document.querySelector('.form-success')?.classList.add('show');
  });

  /* ---- Portfolio filters ---- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const items = document.querySelectorAll('.m-item');
  filterBtns.forEach(btn=>{
    btn.addEventListener('click', ()=>{
      filterBtns.forEach(b=>b.classList.remove('active')); btn.classList.add('active');
      const cat = btn.dataset.filter;
      items.forEach(it=>{
        if(cat==='all' || it.dataset.cat===cat) it.classList.remove('hide'); else it.classList.add('hide');
      });
    });
  });

  /* ---- Lightbox ---- */
  const lightbox = document.querySelector('.lightbox');
  const lbMedia = document.querySelector('.lb-media');
  const lbCaption = document.querySelector('.lb-caption');
  let galleryItems = Array.from(items);
  let lbIndex = 0;
  function openLB(i){
    lbIndex = i;
    const it = galleryItems[i];
    const src = it.dataset.full || it.querySelector('img,video')?.src;
    const isVideo = it.dataset.type === 'video';
    lbMedia.innerHTML = isVideo ? `<video src="${src}" controls autoplay></video>` : `<img src="${src}" alt="">`;
    lbCaption.textContent = it.dataset.title || '';
    lightbox.classList.add('open');
  }
  items.forEach((it,i)=> it.addEventListener('click', ()=> openLB(i)));
  document.querySelector('.lb-close')?.addEventListener('click', ()=> lightbox.classList.remove('open'));
  document.querySelector('.lb-next')?.addEventListener('click', ()=> openLB((lbIndex+1)%galleryItems.length));
  document.querySelector('.lb-prev')?.addEventListener('click', ()=> openLB((lbIndex-1+galleryItems.length)%galleryItems.length));
  lightbox?.addEventListener('click', e=>{ if(e.target===lightbox) lightbox.classList.remove('open'); });

  /* ---- Before / After slider ---- */
  document.querySelectorAll('.ba-wrap').forEach(wrap=>{
    const after = wrap.querySelector('.ba-after');
    const slider = wrap.querySelector('.ba-slider');
    let dragging = false;
    function move(x){
      const rect = wrap.getBoundingClientRect();
      let pct = ((x-rect.left)/rect.width)*100;
      pct = Math.max(0,Math.min(100,pct));
      after.style.clipPath = `inset(0 0 0 ${pct}%)`;
      slider.style.left = pct+'%';
    }
    wrap.addEventListener('mousedown', e=>{ dragging=true; move(e.clientX); });
    window.addEventListener('mousemove', e=>{ if(dragging) move(e.clientX); });
    window.addEventListener('mouseup', ()=> dragging=false);
    wrap.addEventListener('touchstart', e=> move(e.touches[0].clientX));
    wrap.addEventListener('touchmove', e=> move(e.touches[0].clientX));
  });

  /* ---- Parallax hero image ---- */
  const heroBg = document.querySelector('.hero-bg img');
  window.addEventListener('scroll', ()=>{
    if(heroBg) heroBg.style.transform = `scale(1.08) translateY(${window.scrollY*0.25}px)`;
  });

});
