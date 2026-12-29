// Barra de navegação ganha fundo ao rolar
const nav = document.getElementById('nav');
const aoRolar = () => nav.classList.toggle('rolou', window.scrollY > 40);
window.addEventListener('scroll', aoRolar, { passive: true });
aoRolar();

// Menu do celular: abre no botão e fecha ao escolher uma seção, tocar fora ou apertar Esc
const menuBotao = document.getElementById('menu-botao');
const alternarMenu = (abrir) => {
  nav.classList.toggle('menu-aberto', abrir);
  menuBotao.setAttribute('aria-expanded', String(abrir));
  menuBotao.setAttribute('aria-label', abrir ? 'Fechar menu' : 'Abrir menu');
};
menuBotao.addEventListener('click', () => alternarMenu(!nav.classList.contains('menu-aberto')));
document.addEventListener('click', (e) => {
  if (!nav.contains(e.target) || e.target.closest('.nav a')) alternarMenu(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('menu-aberto')) {
    alternarMenu(false);
    menuBotao.focus();
  }
});

const reduzirMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Luz roxa do hero segue o cursor
const hero = document.querySelector('.hero');
const luz = document.getElementById('luz');
if (!reduzirMovimento && window.matchMedia('(pointer: fine)').matches) {
  hero.addEventListener('pointermove', (e) => {
    const r = hero.getBoundingClientRect();
    luz.style.setProperty('--x', `${e.clientX - r.left}px`);
    luz.style.setProperty('--y', `${e.clientY - r.top}px`);
  });
}

// Efeito de digitação no hero
const frases = ['sites rápidos.', 'experiências bonitas.', 'negócios online.', 'código limpo.'];
const alvo = document.getElementById('digitando');
if (reduzirMovimento) {
  alvo.textContent = frases[0];
} else {
  let i = 0, letra = 0, apagando = false;
  const digitar = () => {
    const frase = frases[i];
    letra += apagando ? -1 : 1;
    alvo.textContent = frase.slice(0, letra);
    let espera = apagando ? 40 : 80;
    if (!apagando && letra === frase.length) { apagando = true; espera = 1800; }
    else if (apagando && letra === 0) { apagando = false; i = (i + 1) % frases.length; espera = 300; }
    setTimeout(digitar, espera);
  };
  alvo.textContent = '';
  setTimeout(digitar, 900);
}

// Copiar e-mail ao clicar (e ainda abre o app de e-mail)
const email = document.getElementById('email');
const copiado = document.getElementById('copiado');
email.addEventListener('click', () => {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(email.dataset.email).then(() => {
      copiado.textContent = 'copiado!';
      copiado.classList.add('ativo');
      setTimeout(() => copiado.classList.remove('ativo'), 2000);
    }).catch(() => {});
  }
});

document.getElementById('ano').textContent = new Date().getFullYear();
