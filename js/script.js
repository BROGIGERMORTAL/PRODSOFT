// Interaction: menu toggle, simple testimonials auto-rotate, form validation
document.addEventListener('DOMContentLoaded', function(){
  // Menu burger
  const burger = document.querySelector('.header__burger');
  const nav = document.querySelector('.header__nav');
  burger && burger.addEventListener('click', function(){
    const expanded = burger.getAttribute('aria-expanded') === 'true';
    burger.setAttribute('aria-expanded', String(!expanded));
    if(nav.style.display === 'flex') nav.style.display = 'none';
    else nav.style.display = 'flex';
  });

  // Testimonials rotate (simple)
  const testimonials = document.querySelectorAll('.testimonial');
  let tIndex = 0;
  function showTestimonials(){
    testimonials.forEach((t,i)=>{
      t.style.opacity = i === tIndex ? '1' : '0.25';
      t.style.transform = i === tIndex ? 'scale(1.02)' : 'scale(1)';
    });
    tIndex = (tIndex + 1) % testimonials.length;
  }
  if(testimonials.length) setInterval(showTestimonials, 3500);

  // Form validation
  const form = document.getElementById('contactForm');
  const status = document.querySelector('.form__status');
  form.addEventListener('submit', function(e){
    e.preventDefault();
    let valid = true;
    const inputs = form.querySelectorAll('.form__input');
    inputs.forEach(input => {
      const errorEl = input.parentElement.querySelector('.form__error');
      input.classList.remove('form__input--error','form__input--success');
      if(input.hasAttribute('required') && !input.value.trim()){
        valid = false;
        input.classList.add('form__input--error');
        if(errorEl) errorEl.textContent = 'Campo requerido';
      } else if(input.type === 'email' && input.value){
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if(!re.test(input.value)){
          valid = false;
          input.classList.add('form__input--error');
          if(errorEl) errorEl.textContent = 'Correo inválido';
        } else {
          input.classList.add('form__input--success');
          if(errorEl) errorEl.textContent = '';
        }
      } else {
        input.classList.add('form__input--success');
        if(errorEl) errorEl.textContent = '';
      }
    });
    if(valid){
      status.textContent = 'Mensaje enviado (simulado). Gracias.';
      form.reset();
      // clear success states after small timeout
      setTimeout(()=>{
        inputs.forEach(i=>i.classList.remove('form__input--success'));
        status.textContent = '';
      }, 2500);
    } else {
      status.textContent = 'Corrige los errores en el formulario.';
    }
  });
});
