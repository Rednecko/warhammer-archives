/* Keep native Material section navigation; add a page-contents list on the left at desktop widths.
   On narrow viewports, the same headings are available in an inline native disclosure.
   The default Material table of contents is retained if enhancement cannot run. */
(function () {
  function enhance() {
    if (!location.pathname.split('/').includes('sons-of-sigismund')) return;
    document.body.setAttribute('data-sigismund', '');
    const article = document.querySelector('.md-content__inner');
    if (!article || article.querySelector('.sigismund-inline-toc')) return;
    const headings = Array.from(article.querySelectorAll('h2[id]'));
    if (!headings.length) return;
    function contents(kind, opened) {
      const details = document.createElement('details');
      details.className = 'sigismund-contents sigismund-' + kind + '-toc';
      details.open = opened;
      const summary = document.createElement('summary');
      summary.textContent = 'Contents on this page';
      details.appendChild(summary);
      const list = document.createElement('ul');
      headings.forEach(function (heading) {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = '#' + encodeURIComponent(heading.id);
        const copy = heading.cloneNode(true);
        copy.querySelectorAll('.headerlink').forEach(function (link) { link.remove(); });
        a.textContent = copy.textContent.trim();
        li.appendChild(a);
        list.appendChild(li);
      });
      details.appendChild(list);
      return details;
    }
    const banner = article.querySelector('.sigismund-banner');
    const intro = banner && article.querySelector('p');
    const insertion = intro || article.querySelector('h1');
    if (insertion) insertion.insertAdjacentElement('afterend', contents('inline', false));
    const primary = document.querySelector('.md-sidebar--primary .md-sidebar__inner');
    if (primary) {
      primary.insertBefore(contents('sidebar', true), primary.firstChild);
      document.body.setAttribute('data-sigismund-toc', '');
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', enhance, {once:true});
  else enhance();
})();
