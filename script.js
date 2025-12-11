const navToggle = document.querySelector('.nav__toggle');
const navMenu = document.getElementById('nav-menu');
const form = document.querySelector('.contact__form');
const feedback = document.querySelector('.form__feedback');

function toggleNav() {
  const isOpen = navMenu.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
}

navToggle?.addEventListener('click', toggleNav);

navMenu?.addEventListener('click', (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    navMenu.classList.remove('is-open');
    navToggle?.setAttribute('aria-expanded', 'false');
  }
});

form?.addEventListener('submit', (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const name = formData.get('name')?.toString().trim();
  const email = formData.get('email')?.toString().trim();
  const message = formData.get('message')?.toString().trim();

  if (!name || !email || !message) {
    feedback.textContent = '모든 필드를 입력해주세요.';
    feedback.style.color = '#fca5a5';
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    feedback.textContent = '올바른 이메일 주소를 입력해주세요.';
    feedback.style.color = '#fca5a5';
    return;
  }

  feedback.textContent = '메시지를 받았어요! 최대한 빨리 답변드릴게요.';
  feedback.style.color = '#7dd3fc';
  form.reset();
});

