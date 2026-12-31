const langButton = document.getElementById('languageSwitch');
let currentLang = document.documentElement.lang;
function setLanguage(lang){
  currentLang = lang;
  document.documentElement.lang = lang;
  document.body.classList.toggle('ko', lang === 'ko');
  document.querySelectorAll('[data-en][data-ko]').forEach(el => {
    const value = el.dataset[lang];
    if (value !== undefined) el.innerHTML = value;
  });
  langButton.textContent = lang === 'en' ? '한국어' : 'English';
  langButton.setAttribute('aria-label', langButton.textContent);
  langButton.lang = lang === 'en' ? 'ko' : 'en';
}
langButton.addEventListener('click', () => setLanguage(currentLang === 'en' ? 'ko' : 'en'));
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded','false');
}));
document.getElementById('year').textContent = new Date().getFullYear();

const application = document.getElementById('membershipForm');
const review = document.getElementById('formStatus');
function clearReview() {
  review.replaceChildren();
}
application.addEventListener('input', clearReview);
langButton.addEventListener('click', clearReview);
application.addEventListener('submit', event => {
  event.preventDefault();
  if (!application.reportValidity()) return;
  const heading = document.createElement('h3');
  heading.textContent = currentLang === 'en' ? 'Review your application' : '신청 내용 확인';
  const list = document.createElement('dl');
  for (const field of application.querySelectorAll('[name]')) {
    const term = document.createElement('dt');
    const value = document.createElement('dd');
    term.textContent = field.type === 'checkbox'
      ? (currentLang === 'en' ? 'Membership pledge' : '회원 서약')
      : field.labels[0].querySelector('span').textContent.replace(/\s*\*$/, '');
    value.textContent = field.type === 'file' ? field.files[0].name
      : field.type === 'checkbox' ? (currentLang === 'en' ? 'Agreed' : '동의함') : field.value;
    list.append(term, value);
  }
  review.replaceChildren(heading, list);
  review.focus();
});


const sizeButton = document.querySelector('.size-toggle');
function setSize(large) {
  document.documentElement.classList.toggle('large-type', large);
  sizeButton.setAttribute('aria-pressed', String(large));
  sizeButton.textContent = large ? 'A−' : 'A+';
  sizeButton.title = currentLang === 'ko' ? '큰 글씨' : 'Larger text';
  sizeButton.setAttribute('aria-label', sizeButton.title);
}
try { setSize(localStorage.getItem('gms-large') === 'true'); }
catch { setSize(false); }
sizeButton.addEventListener('click', () => {
  setSize(sizeButton.getAttribute('aria-pressed') !== 'true');
  try { localStorage.setItem('gms-large', sizeButton.getAttribute('aria-pressed')); } catch {}
});
function closeMenu() {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded','false');
}
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    closeMenu();
    menuButton.focus();
  }
});
function dismissMenu(event) {
  if (!nav.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
}
document.addEventListener('click', dismissMenu);
document.addEventListener('focusin', dismissMenu);
const viewer = document.createElement('dialog');
viewer.className = 'photo-view';
viewer.setAttribute('aria-labelledby','photo-caption');
viewer.innerHTML = '<button type="button" class="button button-red"></button><img alt=""><p id="photo-caption"></p>';
document.body.append(viewer);
viewer.querySelector('button').onclick = () => viewer.close();
viewer.onclick = event => { if (event.target === viewer) viewer.close(); };
document.querySelectorAll('#gallery figure, .archive figure').forEach((figure,index) => {
  const image = figure.querySelector('img');
  const caption = figure.querySelector('figcaption');
  caption.id = 'caption-' + index;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'photo-open';
  button.setAttribute('aria-describedby', caption.id);
  button.innerHTML = '<span data-en="Enlarge +" data-ko="확대 +">Enlarge +</span>';
  image.replaceWith(button);
  button.prepend(image);
  button.onclick = () => {
    viewer.querySelector('button').textContent = currentLang === 'ko' ? '닫기 ×' : 'Close ×';
    viewer.querySelector('img').src = image.src;
    viewer.querySelector('p').textContent = caption.innerText;
    viewer.showModal();
  };
});
function updateLanguageControls() {
  setSize(document.documentElement.classList.contains('large-type'));
  nav.setAttribute('aria-label', currentLang === 'ko' ? '주 메뉴' : 'Main navigation');
}
langButton.addEventListener('click', updateLanguageControls);
setLanguage(currentLang);
updateLanguageControls();
