/* GBX TECH: medición de contactos (WhatsApp, correo, formularios) para Google Analytics. */
(function () {
  function enviar(nombre, params) {
    if (typeof window.gtag === 'function') { window.gtag('event', nombre, params); }
    else { (window.dataLayer = window.dataLayer || []).push(Object.assign({ event: nombre }, params)); }
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var metodo = null;
    if (href.indexOf('https://wa.me/') === 0) metodo = 'whatsapp';
    else if (href.indexOf('mailto:') === 0) metodo = 'correo';
    else if (href.indexOf('forms.cloud.microsoft') !== -1) metodo = 'formulario';
    if (!metodo) return;
    var texto = (a.getAttribute('aria-label') || a.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 90);
    var ubicacion = a.classList.contains('wa-float') ? 'boton_flotante'
      : a.closest('header') ? 'menu'
      : a.closest('footer') ? 'pie_de_pagina' : 'contenido';
    var params = { method: metodo, link_text: texto, link_location: ubicacion, page_path: location.pathname };
    enviar('generate_lead', params);
    enviar(metodo === 'whatsapp' ? 'click_whatsapp' : metodo === 'correo' ? 'click_correo' : 'click_formulario', params);
  }, true);
})();
