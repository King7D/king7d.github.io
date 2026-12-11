(() => {
  const pages = [
    ['index.html', 'Home'], ['about.html', 'About'], ['projects.html', 'Projects'],
    ['investment.html', 'Investment'], ['contact.html', 'Contact']
  ];
  const script = document.currentScript;
  const siteRoot = new URL('.', script.src);
  const href = (path) => new URL(path, siteRoot).href;
  const currentPath = window.location.pathname.slice(siteRoot.pathname.length) || 'index.html';

  window.scaleCanvasForDPI = (canvas, ctx, width, height) => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2.5);
    canvas.width = Math.floor(width * ratio);
    canvas.height = Math.floor(height * ratio);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    return ratio;
  };

  function addSiteNavigation() {
    const links = pages.map(([file, label]) => {
      const state = currentPath === file ? ' aria-current="page"'
        : file === 'projects.html' && currentPath.startsWith('projects/') ? ' aria-current="true"' : '';
      return `<li><a href="${href(file)}"${state}>${label}</a></li>`;
    }).join('');
    document.body.insertAdjacentHTML('afterbegin', `
      <header class="site-header">
        <a class="skip-link cyber-btn" href="#main-content">Skip to content</a>
        <nav class="site-nav" aria-label="Main navigation">
          <a class="wordmark" href="${href('index.html')}"><span class="wordmark-mark" aria-hidden="true">[XW]</span> Xiaoxian Wang</a>
          <ul>${links}</ul>
        </nav>
      </header>`);
    document.body.insertAdjacentHTML('beforeend', `
      <footer class="site-footer"><span>Xiaoxian Wang</span><span>Vancouver, Canada</span></footer>`);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', addSiteNavigation, { once: true });
  } else {
    addSiteNavigation();
  }
})();
