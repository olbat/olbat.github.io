const followBtn = document.querySelector('.author__urls-wrapper button');
if (followBtn) {
  followBtn.addEventListener('click', function() {
    document.querySelector('.author__urls').classList.toggle('is--visible');
  });
}

const linkIcon = '@@ICON:link@@'; // replaced at build time with an inline SVG span
document.querySelectorAll('.page__content :is(h1,h2,h3,h4,h5,h6)[id]').forEach(function(h) {
  const a = document.createElement('a');
  a.className = 'header-link';
  a.href = '#' + h.id;
  a.title = 'Permalink';
  a.setAttribute('aria-label', 'Permalink');
  a.innerHTML = linkIcon;
  h.appendChild(a);
});

if (navigator.clipboard) {
  document.querySelectorAll('.page_ids__copy').forEach(function(b) {
    b.hidden = false;
    b.addEventListener('click', function(e) {
      e.preventDefault(); // don't toggle the parent <details>
      navigator.clipboard.writeText(b.closest('details').querySelector('.page_ids__key').textContent).then(function() {
        b.textContent = 'Copied';
        setTimeout(function() { b.textContent = 'Copy'; }, 1500);
      });
    });
  });
}
