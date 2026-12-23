// Les textes vivent dans la page (index.html) : la 3D les lit là, il n'y a qu'un endroit à modifier.
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const PROJECTS = $$('#projets li a').map(a => ({ name: a.dataset.name, cat: a.dataset.cat, img: a.dataset.img, href: a.href }));
export const SERVICES = $$('#services article').map(el => ({ el, name: el.querySelector('h3').textContent.trim() }));
