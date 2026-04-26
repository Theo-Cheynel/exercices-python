function currentId() {
  const n = parseInt(location.hash.slice(1), 10);
  return Number.isFinite(n) && n > 0 ? n : 1;
}

function renderHints(hints) {
  if (!hints || !hints.length) return '';
  const items = hints.map((h, i) => `
    <details class="hint">
      <summary>Indice ${i + 1}</summary>
      <div>${h}</div>
    </details>
  `).join('');
  return `<section><h2>Indices</h2>${items}</section>`;
}

function renderSolution(solution) {
  if (!solution) return '';
  return `
    <section>
      <h2>Solution</h2>
      <details class="solution">
        <summary>Afficher la solution</summary>
        <div>${solution}</div>
      </details>
    </section>
  `;
}

function renderExtension(ext) {
  if (!ext) return '';
  return `
    <section class="extension">
      <h2 class="extension-title">Extension</h2>
      <div class="statement">${ext.statement}</div>
      ${renderHints(ext.hints)}
      ${renderSolution(ext.solution)}
    </section>
  `;
}

function setNavLink(el, target) {
  if (target) {
    el.href = `#${target.id}`;
    el.classList.remove('disabled');
  } else {
    el.removeAttribute('href');
    el.classList.add('disabled');
  }
}

function render() {
  const id = currentId();
  const ex = EXERCISES.find(e => e.id === id);
  const article = document.getElementById('exercise');
  const counter = document.getElementById('counter');

  if (!ex) {
    article.innerHTML = `<h1>Exercice introuvable</h1><p>Aucun exercice avec l'identifiant ${id}.</p>`;
    counter.textContent = '';
    setNavLink(document.getElementById('prev'), null);
    setNavLink(document.getElementById('next'), EXERCISES[0]);
    return;
  }

  article.innerHTML = `
    <h1>${ex.id}. ${ex.title}</h1>
    <div class="statement">${ex.statement}</div>
    ${renderHints(ex.hints)}
    ${renderSolution(ex.solution)}
    ${renderExtension(ex.extension)}
  `;

  counter.textContent = `${ex.id} / ${EXERCISES.length}`;

  const sorted = [...EXERCISES].sort((a, b) => a.id - b.id);
  const idx = sorted.findIndex(e => e.id === ex.id);
  setNavLink(document.getElementById('prev'), sorted[idx - 1]);
  setNavLink(document.getElementById('next'), sorted[idx + 1]);

  document.title = `Exercice ${ex.id} — ${ex.title}`;
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
window.addEventListener('DOMContentLoaded', render);
