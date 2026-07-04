  document.getElementById('year').textContent = new Date().getFullYear();

  const burger = document.getElementById('burgerBtn');
  const panel = document.getElementById('mobilePanel');
  burger.addEventListener('click', () => {
    const open = panel.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });
  panel.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    panel.classList.remove('open');
    burger.setAttribute('aria-expanded', false);
  }));

  const WA_NUMBER = "919101080162";
  const EMAIL = "eglubora@gmail.com";

  function getFormValues(){
    return {
      name: document.getElementById('fname').value.trim() || "Not provided",
      phone: document.getElementById('fphone').value.trim() || "Not provided",
      course: document.getElementById('fcourse').value,
      msg: document.getElementById('fmsg').value.trim() || "None"
    };
  }

  function sendWhatsApp(){
    const v = getFormValues();
    const text = `Hi IAPS, I'd like to enquire about a course.%0A%0AName: ${encodeURIComponent(v.name)}%0APhone: ${encodeURIComponent(v.phone)}%0ACourse: ${encodeURIComponent(v.course)}%0AMessage: ${encodeURIComponent(v.msg)}`;
    window.open(`https://wa.me/${WA_NUMBER}?text=${text}`, '_blank');
  }

  function sendEmail(){
    const v = getFormValues();
    const subject = encodeURIComponent(`Course Enquiry — ${v.course}`);
    const body = encodeURIComponent(`Hi IAPS,\n\nI'd like to enquire about the ${v.course} course.\n\nName: ${v.name}\nPhone: ${v.phone}\nMessage: ${v.msg}\n\nThanks.`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  }

  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting){ e.target.classList.add('show'); io.unobserve(e.target); } });
  }, { threshold: 0.15 });
  revealEls.forEach(el => io.observe(el));
