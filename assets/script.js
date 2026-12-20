// Menu mobile
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', false);
}));
// Année automatique dans le pied de page
document.getElementById('year').textContent = new Date().getFullYear();

// Bouton « Copier l'adresse » (page Contact)
const copyBtn = document.getElementById('copy-email');
if (copyBtn && navigator.clipboard) {
  const label = copyBtn.textContent;
  copyBtn.hidden = false;
  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(document.getElementById('email').textContent.trim());
      copyBtn.textContent = 'Adresse copiée ✓';
    } catch {
      // Copie refusée par le navigateur : l'adresse est sélectionnée, prête à copier
      getSelection().selectAllChildren(document.getElementById('email'));
      copyBtn.textContent = 'Adresse sélectionnée';
    }
    setTimeout(() => { copyBtn.textContent = label; }, 2500);
  });
}

// Images agrandies par-dessus la page (fermeture : bouton, Échap ou clic à côté)
const zoomLinks = document.querySelectorAll('figure a[href^="images/"]');
if (zoomLinks.length && window.HTMLDialogElement) {
  const viewer = document.createElement('dialog');
  viewer.className = 'viewer';
  viewer.setAttribute('aria-label', 'Image agrandie');
  viewer.innerHTML = '<button class="viewer-close" type="button">✕ Fermer</button><div class="viewer-scroll"><img alt=""></div>';
  document.body.append(viewer);
  const big = viewer.querySelector('img');
  zoomLinks.forEach(a => a.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return; // nouvel onglet demandé
    e.preventDefault();
    big.src = a.href;
    big.alt = a.querySelector('img').alt;
    viewer.showModal();
  }));
  viewer.addEventListener('click', e => { if (e.target !== big) viewer.close(); });
}
