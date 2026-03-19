document.addEventListener('DOMContentLoaded',function(){
  const form = document.getElementById('request-form');
  const msg = document.getElementById('form-msg');
  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    msg.textContent = '';
    const data = new FormData(form);
    const payload = {
      name: data.get('name') || '',
      phone: data.get('phone') || '',
      service: data.get('service') || '',
      details: data.get('details') || ''
    };

    // If the form has a data-formspree attribute, send to Formspree (hosted)
    const fsUrl = form.dataset.formspree;
    try {
      let res, json;
      if (fsUrl) {
        // Formspree expects form-encoded or JSON depending on account; use JSON
        res = await fetch(fsUrl, {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify(payload)
        });
        json = await res.json().catch(()=>({}));
        if (res.ok) {
          msg.style.color = 'green';
          msg.textContent = json.message || 'Request sent — we will contact you shortly.';
          form.reset();
        } else {
          msg.style.color = 'crimson';
          msg.textContent = json.error || 'Failed to send via Formspree.';
        }
      } else {
        // fallback to local server endpoint
        res = await fetch('/api/request', {
          method: 'POST',
          headers: {'Content-Type':'application/json'},
          body: JSON.stringify(payload)
        });
        json = await res.json();
        if (res.ok) {
          msg.style.color = 'green';
          msg.textContent = json.message || 'Request sent — we will call you soon.';
          form.reset();
        } else {
          msg.style.color = 'crimson';
          msg.textContent = json.error || 'There was an error sending your request.';
        }
      }
    } catch (err) {
      msg.style.color = 'crimson';
      msg.textContent = 'Network error — please try again or call +265 882 201 546.';
    }
    setTimeout(()=> msg.textContent = '', 8000);
  });

  // Mobile nav toggle
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navBackdrop = document.getElementById('nav-backdrop');
  if (navToggle && navMenu) {
    // Use mobile-panel class to enable animated open/close
    navMenu.classList.add('mobile-panel');
    navToggle.setAttribute('aria-expanded','false');

    // function to set nav open state
    function setNavOpen(isOpen){
      if (isOpen) navMenu.classList.add('open'); else navMenu.classList.remove('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      if (navBackdrop) {
        if (isOpen) { navBackdrop.classList.add('visible'); navBackdrop.setAttribute('aria-hidden','false'); }
        else { navBackdrop.classList.remove('visible'); navBackdrop.setAttribute('aria-hidden','true'); }
      }
      console.debug('nav state ->', isOpen);
    }

    // primary click handler
    navToggle.addEventListener('click', (e)=>{
      // prevent other handlers from interfering
      e.stopPropagation();
      const isOpen = navMenu.classList.toggle('open');
      setNavOpen(isOpen);
    });

    // capture-phase fallback: some device emulators wrap pages in iframes
    // and can intercept click events; this listener captures clicks early
    document.addEventListener('click', function captureToggle(ev){
      const btn = ev.target && ev.target.closest && ev.target.closest('#nav-toggle');
      if (btn) {
        ev.preventDefault();
        ev.stopPropagation();
        const isOpen = !navMenu.classList.contains('open');
        setNavOpen(isOpen);
      }
    }, true);

    // close nav when a link is clicked (mobile)
    navMenu.querySelectorAll('.nav-link').forEach(a=>{
      a.addEventListener('click', ()=>{
        if (navMenu.classList.contains('open')){
          navMenu.classList.remove('open');
          navToggle.setAttribute('aria-expanded','false');
          navBackdrop.classList.remove('visible');
          navBackdrop.setAttribute('aria-hidden','true');
        }
      });
    });
    // close button inside panel
    const navClose = document.getElementById('nav-close');
    if (navClose) {
      navClose.addEventListener('click', ()=>{
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded','false');
        if (navBackdrop) { navBackdrop.classList.remove('visible'); navBackdrop.setAttribute('aria-hidden','true'); }
      });
    }
    // clicking backdrop closes menu
    if (navBackdrop) {
      navBackdrop.addEventListener('click', ()=>{
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded','false');
        navBackdrop.classList.remove('visible');
        navBackdrop.setAttribute('aria-hidden','true');
      });
    }
  }
});
