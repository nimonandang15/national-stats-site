// NusaData — views. One job: render each hash route into #app.
// Every figure printed here carries its source and year next to it.

import {
  HEADLINES, POPULATION_SERIES, GDP_GROWTH_SERIES, POVERTY_SERIES,
  INFLATION_SERIES, UNEMPLOYMENT_SERIES, PROVINCES, SOURCES, META,
} from './data.js';
import { barChart, lineChart, provinceBars } from './charts.js';

function esc(value) {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function srcLine(h) {
  return `<p class="source">Source: ${esc(h.source)}, ${h.year}</p>`;
}

function statCard(h, hero) {
  return `<article class="stat-card${hero ? ' hero' : ''}">
    <div class="label">${esc(h.label)}</div>
    <div class="value">${esc(h.value)} <small>${esc(h.unit)}</small></div>
    <p class="note">${esc(h.note)}</p>${srcLine(h)}</article>`;
}

function withLabel(key) {
  return { label: key, ...HEADLINES[key] };
}

function yearOptions(series, selected) {
  return series.map((d) => `<option value="${d.year}"${d.year === selected ? ' selected' : ''}>${d.year}</option>`).join('');
}

// ---------- Overview ----------
export function viewOverview() {
  const pop = POPULATION_SERIES;
  const growth = GDP_GROWTH_SERIES[POPULATION_SERIES.length - 1].value;
  return `
  <section class="page-head">
    <span class="kicker">Indonesia · ${esc(META.updated)}</span>
    <h1>Indonesia in Numbers</h1>
    <p>One page for the figures people actually look up: how many of us there are, how the
    economy is doing, and how life is changing — each with its source and year.</p>
  </section>

  <section class="stat-grid" aria-label="Headline figures">
    ${statCard({ ...withLabel('population'), label: 'Population' }, true)}
    ${statCard({ ...withLabel('gdp'), label: 'GDP (nominal)' })}
    ${statCard({ ...withLabel('growth'), label: 'Economic growth' })}
    ${statCard({ ...withLabel('inflation'), label: 'Inflation' })}
    ${statCard({ ...withLabel('unemployment'), label: 'Unemployment' })}
    ${statCard({ ...withLabel('poverty'), label: 'Poverty rate' })}
    ${statCard({ ...withLabel('lifeExpectancy'), label: 'Life expectancy' })}
    ${statCard({ ...withLabel('provinces'), label: 'Provinces' })}
  </section>

  <section class="panel">
    <h2 class="chart-title">Population, 2015–2024</h2>
    <p class="chart-sub">Millions, mid-year estimates. The 2020 census counted 270.2 million.</p>
    <div class="chart-wrap">${lineChart(pop, { decimals: 0 })}</div>
    <p class="source">Source: BPS, 2015–2024</p>
  </section>

  <section class="two-col">
    <div class="panel">
      <h2 class="chart-title">The economy in ${pop[pop.length - 1].year}</h2>
      <p>Real GDP grew <strong>${growth}%</strong> in 2024, the fifth straight year of growth
      above 5% outside the pandemic year. Inflation fell to 1.57%, its lowest in a decade,
      while unemployment dropped to 4.91% — the lowest since the series began.</p>
      <p><a href="#/economy">Explore the economy →</a></p>
    </div>
    <div class="panel">
      <h2 class="chart-title">Where people live</h2>
      <p>About 156 million people — more than half the country — live on Java, an island
      smaller than Sumatra. The three largest provinces alone hold more people than
      most countries.</p>
      <p><a href="#/provinces">See all 38 provinces →</a></p>
    </div>
  </section>

  <section class="panel">
    <h2 class="chart-title">Five largest provinces</h2>
    <p class="chart-sub">Population in millions, 2024 estimates (BPS).</p>
    <div class="table-wrap"><table>
      <thead><tr><th>Province</th><th class="num">Population (m)</th><th>Share of largest</th></tr></thead>
      <tbody>${provinceBars(PROVINCES, 5)}</tbody>
    </table></div>
  </section>

  <section>
    <h2>Explore by topic</h2>
    <div class="link-grid">
      <a class="link-card" href="#/population"><strong>Population</strong><span>281.6 million people, the 2015–2024 trend and the Java story.</span></a>
      <a class="link-card" href="#/economy"><strong>Economy</strong><span>GDP, growth, inflation, jobs and trade — 2024 in full.</span></a>
      <a class="link-card" href="#/education"><strong>Education</strong><span>Literacy, years of schooling and what children can expect.</span></a>
      <a class="link-card" href="#/health"><strong>Health</strong><span>Life expectancy, stunting and child survival.</span></a>
      <a class="link-card" href="#/provinces"><strong>Provinces</strong><span>All 38 provinces, searchable and sortable.</span></a>
      <a class="link-card" href="#/sources"><strong>Sources &amp; methods</strong><span>Where every number comes from, and what is rounded.</span></a>
    </div>
  </section>`;
}

// ---------- Population ----------
export function viewPopulation(state) {
  const series = POPULATION_SERIES;
  const sel = state.year || 2024;
  const row = series.find((d) => d.year === sel) || series[series.length - 1];
  const prev = series.find((d) => d.year === sel - 1);
  const change = prev ? ((row.value - prev.value) / prev.value * 100).toFixed(2) : '—';
  const java = PROVINCES.filter((p) => p.island === 'Java').reduce((s, p) => s + p.pop, 0);
  return `
  <section class="page-head">
    <span class="kicker">People</span>
    <h1>Population</h1>
    <p>Indonesia is the world's fourth most populous country. Pick a year to see the
    estimate, or follow the decade-long trend below.</p>
  </section>

  <section class="panel">
    <div class="controls">
      <label for="year-select">Year</label>
      <select id="year-select" data-action="year">${yearOptions(series, sel)}</select>
      <span class="hint">Estimates are mid-year, from BPS.</span>
    </div>
    <div class="stat-grid two">
      <article class="stat-card hero">
        <div class="label">Population in ${row.year}</div>
        <div class="value">${row.value.toFixed(1)} <small>million</small></div>
        <p class="note">${prev ? `Up ${change}% on ${prev.year} (${prev.value.toFixed(1)} million)` : 'First year in the series'}</p>
        <p class="source">Source: BPS, ${row.year}</p>
      </article>
      <article class="stat-card">
        <div class="label">On Java alone</div>
        <div class="value">${java.toFixed(1)} <small>million</small></div>
        <p class="note">About ${Math.round(java / 281.6 * 100)}% of all Indonesians live on Java — six provinces on 7% of the land.</p>
        <p class="source">Source: BPS provincial estimates, 2024</p>
      </article>
    </div>
  </section>

  <section class="panel">
    <h2 class="chart-title">Population trend, 2015–2024</h2>
    <p class="chart-sub">Millions. The 2020 census counted 270.2 million people.</p>
    <div class="chart-wrap">${lineChart(series, { decimals: 0 })}</div>
    <p class="source">Source: BPS, 2015–2024</p>
    <div class="callout"><strong>What changed:</strong> growth has slowed to under 1% a year.
    The population still adds roughly 2.5–3 million people a year — a city the size of
    Surabaya, every year. <span class="source">Source: BPS, 2024</span></div>
  </section>

  <section class="panel">
    <h2 class="chart-title">Five largest provinces</h2>
    <div class="table-wrap"><table>
      <thead><tr><th>Province</th><th class="num">Population (m)</th><th>Share of largest</th></tr></thead>
      <tbody>${provinceBars(PROVINCES, 5)}</tbody>
    </table></div>
    <p><a href="#/provinces">Full table of all 38 provinces →</a></p>
  </section>`;
}

// ---------- Economy ----------
export function viewEconomy(state) {
  const metric = state.metric || 'growth';
  const seriesMap = {
    growth: { data: GDP_GROWTH_SERIES, label: 'Real GDP growth, % year on year', decimals: 2, unit: '%' },
    inflation: { data: INFLATION_SERIES, label: 'Consumer-price inflation, % year on year', decimals: 2, unit: '%' },
    unemployment: { data: UNEMPLOYMENT_SERIES, label: 'Open unemployment rate, % (August)', decimals: 2, unit: '%' },
    poverty: { data: POVERTY_SERIES, label: 'Poverty rate, % of population (September)', decimals: 2, unit: '%' },
  };
  const m = seriesMap[metric];
  const buttons = Object.entries(seriesMap).map(([key, v]) =>
    `<button type="button" data-action="metric" data-metric="${key}" aria-pressed="${key === metric}">${esc(v.label.split(',')[0])}</button>`).join('');
  return `
  <section class="page-head">
    <span class="kicker">Money &amp; work</span>
    <h1>Economy</h1>
    <p>GDP of about Rp 22,139 trillion in 2024, growing 5.03% — with inflation at a
    decade low and unemployment at its lowest on record. Switch the chart to compare
    the four headline series.</p>
  </section>

  <section class="stat-grid">
    ${statCard({ ...withLabel('gdp'), label: 'GDP (nominal)' }, true)}
    ${statCard({ ...withLabel('growth'), label: 'GDP growth' })}
    ${statCard({ ...withLabel('inflation'), label: 'Inflation' })}
    ${statCard({ ...withLabel('unemployment'), label: 'Unemployment' })}
    ${statCard({ ...withLabel('poverty'), label: 'Poverty rate' })}
    ${statCard({ ...withLabel('gini'), label: 'Gini ratio' })}
    ${statCard({ ...withLabel('exports'), label: 'Exports of goods' })}
    <article class="stat-card">
      <div class="label">GDP per person</div>
      <div class="value">Rp 78.6 <small>million</small></div>
      <p class="note">About US$ 4,900 at the 2024 average exchange rate.</p>
      <p class="source">Source: BPS, 2024</p>
    </article>
  </section>

  <section class="panel">
    <h2 class="chart-title">${esc(m.label)}</h2>
    <p class="chart-sub">BPS, 2015–2024. Use the buttons to switch series.</p>
    <div class="controls"><div class="segmented" role="group" aria-label="Chart series">${buttons}</div></div>
    <div class="chart-wrap">${barChart(m.data, { decimals: m.decimals, unit: m.unit, highlightLast: metric === 'growth' })}</div>
    <p class="source">Source: BPS, 2015–2024</p>
    ${metric === 'growth'
      ? `<div class="callout"><strong>Read it:</strong> the only negative bar is 2020 (−2.07%), the pandemic year.
        Every other year in the decade grew between 3.7% and 5.3%.</div>`
      : ''}
    ${metric === 'inflation'
      ? `<div class="callout"><strong>Read it:</strong> the 2022 spike (5.51%) followed the fuel-subsidy cut;
        by 2024 inflation had fallen to 1.57%, the lowest in the decade.</div>`
      : ''}
    ${metric === 'unemployment'
      ? `<div class="callout"><strong>Read it:</strong> unemployment jumped to 7.07% in 2020 and has fallen
        every year since, reaching 4.91% in August 2024.</div>`
      : ''}
    ${metric === 'poverty'
      ? `<div class="callout"><strong>Read it:</strong> poverty fell from 11.13% to 8.57% across the decade,
        interrupted only by the 2020 pandemic rise to 10.19%.</div>`
      : ''}
  </section>

  <section class="panel">
    <h2 class="chart-title">Trade, 2024</h2>
    <ul class="fact-list">
      <li><strong>Exports:</strong> US$ 264.7 billion <span class="source">— BPS, 2024</span></li>
      <li><strong>Imports:</strong> US$ 233.7 billion <span class="source">— BPS, 2024</span></li>
      <li><strong>Surplus:</strong> US$ 31.0 billion, the fifth straight annual surplus <span class="source">— BPS, 2024</span></li>
    </ul>
  </section>`;
}

// ---------- Education ----------
export function viewEducation() {
  return `
  <section class="page-head">
    <span class="kicker">Learning</span>
    <h1>Education</h1>
    <p>Nearly every Indonesian can read, but the average adult finished only about
    nine years of school. The gap between access and attainment is the story here.</p>
  </section>

  <section class="stat-grid">
    ${statCard({ ...withLabel('literacy'), label: 'Literacy (15+)' }, true)}
    ${statCard({ ...withLabel('schooling'), label: 'Mean years of schooling' })}
    ${statCard({ ...withLabel('expectedSchooling'), label: 'Expected years of schooling' })}
    <article class="stat-card">
      <div class="label">Primary enrolment</div>
      <div class="value">≈99 <small>%</small></div>
      <p class="note">Net enrolment rate at primary level — nearly universal.</p>
      <p class="source">Source: BPS, 2023</p>
    </article>
  </section>

  <section class="panel">
    <h2 class="chart-title">What the numbers mean</h2>
    <ul class="fact-list">
      <li><strong>Literacy 98.7%</strong> — of Indonesians aged 15 and over can read and write.
        <span class="source">Source: BPS, 2023</span></li>
      <li><strong>9.0 years of schooling</strong> — the average adult (25+) stopped around the
        first year of senior high school. <span class="source">Source: BPS, 2024</span></li>
      <li><strong>13.2 expected years</strong> — a child starting school today can expect to stay
        in education into tertiary level if current enrolment holds.
        <span class="source">Source: BPS, 2024</span></li>
      <li><strong>Primary school is nearly universal</strong> at ≈99% net enrolment; the drop-off
        comes later, in junior and senior high school. <span class="source">Source: BPS, 2023</span></li>
    </ul>
    <div class="callout"><strong>The gap to close:</strong> Indonesia's children are in school
    longer than their parents were, but finishing senior high school — let alone university —
    is still far from universal. <span class="source">Sources: BPS, 2023–2024</span></div>
  </section>`;
}

// ---------- Health ----------
export function viewHealth() {
  return `
  <section class="page-head">
    <span class="kicker">Wellbeing</span>
    <h1>Health</h1>
    <p>Indonesians live longer than ever — about 74 years — but one child in five
    under five is stunted, and child survival still lags the region's best.</p>
  </section>

  <section class="stat-grid">
    ${statCard({ ...withLabel('lifeExpectancy'), label: 'Life expectancy' }, true)}
    ${statCard({ ...withLabel('stunting'), label: 'Stunting (under-5s)' })}
    ${statCard({ ...withLabel('infantMortality'), label: 'Infant mortality' })}
    ${statCard({ ...withLabel('maternalMortality'), label: 'Maternal mortality' })}
  </section>

  <section class="panel">
    <h2 class="chart-title">What the numbers mean</h2>
    <ul class="fact-list">
      <li><strong>74 years</strong> — life expectancy at birth, up from about 71 a decade ago.
        <span class="source">Source: BPS, 2024</span></li>
      <li><strong>19.8% stunting</strong> — nearly one in five children under five is too short
        for their age, a marker of chronic undernutrition.
        <span class="source">Source: Ministry of Health (SSGI), 2024</span></li>
      <li><strong>≈16 infant deaths per 1,000 live births</strong> — an estimate; the rate has
        roughly halved since 2000. <span class="source">Source: BPS, 2024</span></li>
      <li><strong>189 maternal deaths per 100,000 live births</strong> — the most recent
        published national figure. <span class="source">Source: BPS, 2020</span></li>
    </ul>
    <div class="callout"><strong>The priority:</strong> stunting is the government's flagship
    health target — cutting it below 14% is the stated goal, because stunting in early
    childhood shapes learning and earnings for life.
    <span class="source">Source: Ministry of Health, 2024</span></div>
  </section>`;
}

// ---------- Provinces ----------
export function viewProvinces(state) {
  const q = (state.q || '').toLowerCase();
  const island = state.island || 'All';
  const sortKey = state.sort || 'pop-desc';
  let rows = PROVINCES.filter((p) =>
    (island === 'All' || p.island === island) &&
    (!q || p.name.toLowerCase().includes(q)));
  const sorts = {
    'pop-desc': (a, b) => b.pop - a.pop,
    'pop-asc': (a, b) => a.pop - b.pop,
    'name': (a, b) => a.name.localeCompare(b.name),
  };
  rows = [...rows].sort(sorts[sortKey] || sorts['pop-desc']);
  const total = rows.reduce((s, p) => s + p.pop, 0);
  const islands = ['All', ...new Set(PROVINCES.map((p) => p.island))];
  const max = PROVINCES[0].pop;
  const body = rows.length ? rows.map((p, i) => `<tr${i < 3 && sortKey === 'pop-desc' ? ' class="top-row"' : ''}>
      <td>${esc(p.name)}</td><td>${esc(p.island)}</td>
      <td class="num">${p.pop.toFixed(1)}</td>
      <td class="num">${(p.pop / 281.6 * 100).toFixed(1)}%</td>
      <td class="bar-cell"><span class="mini-bar" style="width:${(p.pop / max * 100).toFixed(1)}%"></span></td>
    </tr>`).join('') : `<tr><td colspan="5">No province matches “${esc(state.q || '')}”. Try clearing the search.</td></tr>`;
  return `
  <section class="page-head">
    <span class="kicker">38 provinces</span>
    <h1>Provinces</h1>
    <p>Every province, from Jawa Barat's 49.9 million people to Papua Selatan's
    half a million. Search, filter by island, or sort the table.</p>
  </section>

  <section class="panel">
    <div class="controls">
      <label for="prov-search">Search</label>
      <input id="prov-search" type="search" data-action="search" placeholder="e.g. Papua, Bali…" value="${esc(state.q || '')}" aria-label="Search provinces">
      <label for="island-filter">Island group</label>
      <select id="island-filter" data-action="island">${islands.map((g) => `<option${g === island ? ' selected' : ''}>${esc(g)}</option>`).join('')}</select>
      <span class="hint">${rows.length} of 38 provinces · ${total.toFixed(1)} million people shown</span>
    </div>
    <div class="table-wrap"><table>
      <thead><tr>
        <th><button type="button" class="sort" data-action="sort" data-sort="name">Province</button></th>
        <th>Island group</th>
        <th class="num"><button type="button" class="sort" data-action="sort" data-sort="${sortKey === 'pop-desc' ? 'pop-asc' : 'pop-desc'}">Population (m)</button></th>
        <th class="num">Share</th><th>Compared with largest</th>
      </tr></thead>
      <tbody>${body}</tbody>
    </table></div>
    <p class="source">Source: BPS, 2024. Populations are mid-year estimates rounded to 0.1 million;
    shares are of the 281.6 million national total, so rounded rows may not add exactly.</p>
  </section>

  <section class="panel">
    <h2 class="chart-title">Ten largest provinces</h2>
    <p class="chart-sub">Population in millions, 2024 estimates (BPS).</p>
    <div class="table-wrap"><table>
      <thead><tr><th>Province</th><th class="num">Population (m)</th><th>Share of largest</th></tr></thead>
      <tbody>${provinceBars(PROVINCES, 10)}</tbody>
    </table></div>
  </section>`;
}

// ---------- Sources ----------
export function viewSources() {
  return `
  <section class="page-head">
    <span class="kicker">Trust</span>
    <h1>Sources &amp; methods</h1>
    <p>Every figure on this site names its source and year where it appears.
    This page collects them, and explains what is rounded or estimated.</p>
  </section>

  <section class="panel">
    <h2 class="chart-title">Where the numbers come from</h2>
    <ul class="fact-list">
      ${SOURCES.map((s) => `<li><strong>${esc(s.name)}</strong> (${esc(s.url)}) — ${esc(s.what)}</li>`).join('')}
    </ul>
  </section>

  <section class="panel">
    <h2 class="chart-title">Methods &amp; honesty notes</h2>
    <ul class="fact-list">
      <li><strong>Provincial populations are rounded estimates</strong> to the nearest 0.1 million
        from BPS 2024 mid-year figures. The rounded parts add to about 281 million, close to
        the published 281.6 million total; small differences are rounding, not error.</li>
      <li><strong>“≈” means approximate.</strong> Infant mortality (≈16) and primary enrolment
        (≈99%) are rounded from published estimates, not exact counts.</li>
      <li><strong>Years matter.</strong> Poverty is measured in September, unemployment in August;
        each figure's label says which survey it comes from.</li>
      <li><strong>Nothing here is live data.</strong> Figures are the latest published values as of
        November 2026. For the newest release, check the source directly.</li>
      <li><strong>NusaData is independent.</strong> It is not affiliated with BPS, the Ministry of
        Health or any government body, and it copies no other site's brand, text or images.</li>
    </ul>
  </section>

  <section class="panel">
    <h2 class="chart-title">Cite this site</h2>
    <p>Suggested citation: “NusaData — Indonesia in Numbers. Figures: Statistics Indonesia (BPS),
    mostly 2024; stunting: Ministry of Health SSGI 2024. Accessed November 2026.”</p>
  </section>`;
}
