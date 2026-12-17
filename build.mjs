import { readFileSync, writeFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
const root = new URL('.', import.meta.url);
const context = { window: {} };
runInNewContext(readFileSync(new URL('profile.js', root), 'utf8'), context);
const p = context.window.researcherProfile;
const esc = (s) => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const link = ({label, url}) => {
  if (!['https:', 'http:', 'mailto:'].includes(new URL(url).protocol)) throw new Error('Unsupported URL');
  return `<a href="${esc(url)}">${esc(label)}</a>`;
};
const authors = s => s.split(p.name).map(esc).join(`<strong>${esc(p.name)}</strong>`);
const bookAuthors = s => s.split(p.nativeName).map(esc).join(`<strong>${esc(p.nativeName)}</strong>`);
const papers = items => items.map(a => `<article class="publication">
  <div class="publication-meta"><span class="venue">${esc(a.venue)}</span><span>${a.year}${a.status ? ` · ${esc(a.status)}` : ''}</span></div>
  <h3>${esc(a.title)}</h3><p class="authors">${authors(a.authors)}</p>
  <div class="paper-links">${a.links.map(link).join('')}</div>
</article>`).join('\n');
const timeline = items => items.map(e => `<li${e.period ? '' : ' class="undated"'}>${e.period ? `<p class="period">${esc(e.period)}</p>` : ''}<div><h3>${esc(e.role)}</h3><p>${esc(e.organization)}</p></div></li>`).join('\n');
writeFileSync(new URL('index.html', root), `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Tomu Hirata — causal inference and treatment effect estimation in experiments with large language models and AI agents.">
  <title>Tomu Hirata | Research</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="masthead"><div class="masthead-inner"><a class="site-name" href="#about">${esc(p.name)}</a><nav aria-label="Main navigation"><a href="#about">About</a><a href="#publications">Publications</a><a href="#books">Books</a><a href="#service">Service</a><a href="#experience">Experience</a><a href="#education">Education</a></nav></div></header>
  <div class="page">
    <aside class="identity" aria-label="Profile">
      <h1>${esc(p.name)}</h1><p class="native-name" lang="ja">${esc(p.nativeName)}</p>
      <p class="affiliation">${esc(p.affiliation)}</p><p class="location">${esc(p.location)}</p>
      <div class="profile-links">${p.links.map(link).join('')}</div>
      <div class="sidebar-interests"><h2>Research interests</h2><ul>${p.interests.map(i => `<li>${esc(i)}</li>`).join('')}</ul></div>
    </aside>
    <main id="main">
      <section id="about" aria-labelledby="about-title"><h2 id="about-title">About me</h2>${p.bio.map(b => `<p>${esc(b)}</p>`).join('\n')}</section>
      <section id="publications" aria-labelledby="publications-title"><h2 id="publications-title">Publications</h2>${papers(p.publications)}</section>
      <section id="preprints" aria-labelledby="preprints-title"><h2 id="preprints-title">Preprints</h2>${papers(p.preprints)}</section>
      <section id="books" aria-labelledby="books-title"><h2 id="books-title">Books</h2>${p.books.map(b => `<article class="publication">
        <div class="publication-meta"><span class="venue" lang="ja">${esc(b.publisher)}</span><span>${b.year} · In Japanese</span></div>
        <h3 lang="ja">${esc(b.title)}</h3><p class="authors" lang="ja">${bookAuthors(b.authors)}（著）</p>
        ${b.supervisors ? `<p class="authors" lang="ja">${bookAuthors(b.supervisors)}（監修）</p>` : ''}
        <div class="paper-links">${link({label:b.linkLabel,url:b.url})}</div>
      </article>`).join('\n')}</section>
      <section id="software" aria-labelledby="software-title"><h2 id="software-title">Open-source software</h2>${p.software.map(s => `<article><h3>${link({label:s.name,url:s.url})}</h3><p>${esc(s.description)}</p></article>`).join('')}</section>
      <section id="service" aria-labelledby="service-title"><h2 id="service-title">Academic service</h2><ul>${p.service.map(s => `<li><strong>${esc(s.conference)}</strong> — ${esc(s.role)}</li>`).join('')}</ul></section>
      <section id="experience" aria-labelledby="experience-title"><h2 id="experience-title">Experience</h2><ul class="timeline">${timeline(p.experience)}</ul></section>
      <section id="education" aria-labelledby="education-title"><h2 id="education-title">Education</h2><ul class="timeline">${timeline(p.education)}</ul></section>
    </main>
  </div>
  <footer><div>© ${esc(p.name)}<span>Research & open-source software</span></div></footer>
</body>
</html>
`);
console.log(`Generated index.html with ${p.publications.length + p.preprints.length} papers and ${p.software.length} open-source projects.`);
