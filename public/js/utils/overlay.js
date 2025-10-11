class OverlayManager {
  constructor(overlayId) {
    this.overlay = document.getElementById(overlayId);
    this.title = document.getElementById('overlay-title');
    this.body = document.getElementById('overlayBody');
    this.footer = document.getElementById('overlayFooter');
    this.closeBtn = document.getElementById('overlayClose');
    this.init();
  }

  init() {
    this.closeBtn.addEventListener('click', () => this.hide());
    window.addEventListener('keydown', e => {
      if (e.key === 'Escape') this.hide();
    });
  }

  show({ title, bodyHTML, footerHTML }) {
    this.title.textContent = title || 'Overlay';
    this.body.innerHTML = bodyHTML || '';
    this.footer.innerHTML = footerHTML || '';
    this.overlay.classList.remove('hidden');
  }

  hide() {
    this.overlay.classList.add('hidden');
  }
}
