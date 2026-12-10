(function () {
  const armies = {'sons-of-sigismund':'sigismund','esoteric-cabal':'thousand-sons','heralds-of-decay':'death-guard','blood-angels':'blood-angels'};
  const army = location.pathname.split('/').find(x => armies[x]);
  if (army) { document.body.dataset.army = armies[army]; if (army === 'sons-of-sigismund') document.body.setAttribute('data-sigismund',''); }
})();

/* A wiki article has one continuous numbered contents tree. On smaller screens
   the same tree remains accessible in the article itself. */
(function () {
  const marker = document.querySelector('.army-article-marker');
  if (!marker) return;
  const article = marker.closest('article');
  if (!article) return;
  const headings = Array.from(article.querySelectorAll('h2[id], h3[id]'));
  if (!headings.length) return;
  const nav = document.createElement('nav');
  nav.className = 'army-contents';
  nav.setAttribute('aria-label', 'Article contents');
  const title = document.createElement('div');
  title.className = 'army-contents-title';
  title.textContent = 'Contents';
  nav.append(title);
  const root = document.createElement('ol');
  nav.append(root);
  const stack = [{level: 2, list: root}];
  for (const heading of headings) {
    const level = Number(heading.tagName.slice(1));
    while (stack.length > 1 && level < stack.at(-1).level) stack.pop();
    while (level > stack.at(-1).level && stack.at(-1).list.lastElementChild) {
      const nested = document.createElement('ol');
      stack.at(-1).list.lastElementChild.append(nested);
      stack.push({level: stack.at(-1).level + 1, list: nested});
    }
    const li = document.createElement('li');
    const link = document.createElement('a');
    link.href = '#' + encodeURIComponent(heading.id);
    link.textContent = heading.textContent.replace(/¶\s*$/, '').trim();
    li.append(link);
    stack.at(-1).list.append(li);
  }
  const sidebar = document.querySelector('.md-sidebar--primary .md-sidebar__inner');
  if (sidebar) {
    sidebar.prepend(nav);
    document.body.classList.add('army-article-layout');
  }
  const mobile = nav.cloneNode(true);
  mobile.classList.add('army-contents-mobile');
  const disclosure = document.createElement('details');
  disclosure.className = 'army-contents-mobile';
  const summary = document.createElement('summary');
  summary.textContent = 'Contents';
  disclosure.append(summary, mobile);
  mobile.classList.remove('army-contents-mobile');
  marker.after(disclosure);
  const links = Array.from(document.querySelectorAll('.army-contents a'));
  function update() {
    let current = headings[0];
    for (const heading of headings) {
      if (heading.getBoundingClientRect().top > 150) break;
      current = heading;
    }
    links.forEach(link => {
      if (decodeURIComponent(link.hash.slice(1)) === current.id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', update, {passive: true});
  update();
})();
