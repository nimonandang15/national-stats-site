// NusaData — router and wiring. One job: turn the hash into a page,
// keep each page's controls working, and highlight the active nav link.

import {
  viewOverview, viewPopulation, viewEconomy, viewEducation,
  viewHealth, viewProvinces, viewSources,
} from './views.js';

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('[data-nav]')];
const navToggle = document.getElementById('nav-toggle');
const mobileNav = document.getElementById('site-nav-mobile');

// Per-page interactive state (kept in memory; a reload resets to defaults).
const state = { year: 2024, metric: 'growth', q: '', island: 'All', sort: 'pop-desc' };

const ROUTES = {
  '/': { view: viewOverview, nav: 'overview', title: 'NusaData — Indonesia in Numbers' },
  '/population': { view: viewPopulation, nav: 'population', title: 'Population — NusaData' },
  '/economy': { view: viewEconomy, nav: 'economy', title: 'Economy — NusaData' },
  '/education': { view: viewEducation, nav: 'education', title: 'Education — NusaData' },
  '/health': { view: viewHealth, nav: 'health', title: 'Health — NusaData' },
  '/provinces': { view: viewProvinces, nav: 'provinces', title: 'Provinces — NusaData' },
  '/sources': { view: viewSources, nav: 'sources', title: 'Sources & methods — NusaData' },
};

function render() {
  const path = location.hash.replace(/^#/, '') || '/';
  const route = ROUTES[path] || ROUTES['/'];
  app.innerHTML = route.view(state);
  document.title = route.title;
  for (const link of navLinks) link.classList.toggle('active', link.dataset.nav === route.nav);
  mobileNav.hidden = true;
  navToggle.setAttribute('aria-expanded', 'false');
  window.scrollTo(0, 0);
  wireControls(route.nav);
}

// Controls live inside the freshly rendered page, so wire them after each render.
function wireControls(nav) {
  const yearSelect = app.querySelector('[data-action="year"]');
  if (yearSelect) {
    yearSelect.addEventListener('change', () => {
      state.year = Number(yearSelect.value);
      render();
    });
  }
  for (const btn of app.querySelectorAll('[data-action="metric"]')) {
    btn.addEventListener('click', () => {
      state.metric = btn.dataset.metric;
      render();
    });
  }
  const search = app.querySelector('[data-action="search"]');
  if (search) {
    search.addEventListener('input', () => {
      state.q = search.value;
      render();
      // Keep the caret where the user left it after re-rendering.
      const again = app.querySelector('[data-action="search"]');
      again.focus();
      again.setSelectionRange(again.value.length, again.value.length);
    });
  }
  const island = app.querySelector('[data-action="island"]');
  if (island) {
    island.addEventListener('change', () => {
      state.island = island.value;
      render();
    });
  }
  for (const btn of app.querySelectorAll('[data-action="sort"]')) {
    btn.addEventListener('click', () => {
      state.sort = btn.dataset.sort;
      render();
    });
  }
}

navToggle.addEventListener('click', () => {
  const open = mobileNav.hidden;
  mobileNav.hidden = !open;
  navToggle.setAttribute('aria-expanded', String(open));
});
mobileNav.addEventListener('click', (event) => {
  if (event.target.tagName === 'A') {
    mobileNav.hidden = true;
    navToggle.setAttribute('aria-expanded', 'false');
  }
});

window.addEventListener('hashchange', render);
render();
