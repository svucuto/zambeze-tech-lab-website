/* Melhorias progressivas: o conteúdo e os contactos funcionam sem JavaScript. */
'use strict';
document.body.classList.add('js');
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navegacao');
if (toggle && nav) {
  toggle.hidden = false;
  const closeMenu = () => { toggle.setAttribute('aria-expanded', 'false'); nav.classList.remove('is-open'); };
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  });
  nav.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { closeMenu(); toggle.focus(); }
  });
  matchMedia('(min-width: 1024px)').addEventListener('change', closeMenu);
}
document.querySelectorAll('[data-year]').forEach(el => { el.textContent = String(new Date().getFullYear()); });
const form = document.querySelector('#quote-form');
if (form) {
  form.hidden = false;
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const fields = new FormData(form);
    const message = [
      'Olá, Zambeze Tech Lab. Gostaria de conversar sobre uma solução digital.',
      '',
      `Nome: ${String(fields.get('nome')).trim()}`,
      `Empresa ou organização: ${String(fields.get('empresa')).trim() || 'Não indicada'}`,
      `Contacto: ${String(fields.get('contacto')).trim()}`,
      `Serviço: ${fields.get('servico')}`,
      '',
      `Necessidade: ${String(fields.get('necessidade')).trim()}`
    ].join('\n');
    // Abrir um rascunho não envia a mensagem: o visitante confirma no WhatsApp.
    window.location.assign(`https://wa.me/258860101028?text=${encodeURIComponent(message)}`);
  });
}
