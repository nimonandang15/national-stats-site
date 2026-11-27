// NusaData — the numbers. One job: hold every figure the site shows,
// with its source and year, so no view ever prints an unsourced number.
//
// All figures come from Statistics Indonesia (BPS) unless noted.
// Provincial populations are rounded to 0.1 million and labelled estimates;
// the rounded parts add to about 281 million, close to the 281.6 million total.

export const META = {
  country: 'Indonesia',
  updated: 'November 2026',
  populationTotal: { value: 281.6, unit: 'million', source: 'BPS', year: 2024 },
};

// Population, mid-year estimates (millions). BPS 2015–2024.
export const POPULATION_SERIES = [
  { year: 2015, value: 255.6 }, { year: 2016, value: 258.7 },
  { year: 2017, value: 261.9 }, { year: 2018, value: 265.0 },
  { year: 2019, value: 268.1 }, { year: 2020, value: 270.2 },
  { year: 2021, value: 272.7 }, { year: 2022, value: 275.8 },
  { year: 2023, value: 278.7 }, { year: 2024, value: 281.6 },
];

// Real GDP growth, % year on year. BPS 2015–2024.
export const GDP_GROWTH_SERIES = [
  { year: 2015, value: 4.88 }, { year: 2016, value: 5.03 },
  { year: 2017, value: 5.07 }, { year: 2018, value: 5.17 },
  { year: 2019, value: 5.02 }, { year: 2020, value: -2.07 },
  { year: 2021, value: 3.70 }, { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 }, { year: 2024, value: 5.03 },
];

// Poverty rate, % of population (September each year). BPS 2015–2024.
export const POVERTY_SERIES = [
  { year: 2015, value: 11.13 }, { year: 2016, value: 10.86 },
  { year: 2017, value: 10.12 }, { year: 2018, value: 9.66 },
  { year: 2019, value: 9.22 }, { year: 2020, value: 10.19 },
  { year: 2021, value: 9.71 }, { year: 2022, value: 9.57 },
  { year: 2023, value: 9.36 }, { year: 2024, value: 8.57 },
];

// Consumer-price inflation, % year on year. BPS 2015–2024.
export const INFLATION_SERIES = [
  { year: 2015, value: 3.35 }, { year: 2016, value: 3.02 },
  { year: 2017, value: 3.61 }, { year: 2018, value: 3.13 },
  { year: 2019, value: 2.72 }, { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 }, { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 }, { year: 2024, value: 1.57 },
];

// Open unemployment rate, % (August each year). BPS 2015–2024.
export const UNEMPLOYMENT_SERIES = [
  { year: 2015, value: 6.18 }, { year: 2016, value: 5.61 },
  { year: 2017, value: 5.50 }, { year: 2018, value: 5.34 },
  { year: 2019, value: 5.28 }, { year: 2020, value: 7.07 },
  { year: 2021, value: 6.49 }, { year: 2022, value: 5.86 },
  { year: 2023, value: 5.45 }, { year: 2024, value: 4.91 },
];

// All 38 provinces: mid-year population 2024, millions, rounded estimates (BPS).
// Island group is the broad region each province sits in.
export const PROVINCES = [
  { name: 'Jawa Barat', island: 'Java', pop: 49.9 },
  { name: 'Jawa Timur', island: 'Java', pop: 41.8 },
  { name: 'Jawa Tengah', island: 'Java', pop: 37.9 },
  { name: 'Sumatera Utara', island: 'Sumatra', pop: 15.6 },
  { name: 'Banten', island: 'Java', pop: 12.4 },
  { name: 'DKI Jakarta', island: 'Java', pop: 10.7 },
  { name: 'Sulawesi Selatan', island: 'Sulawesi', pop: 9.5 },
  { name: 'Lampung', island: 'Sumatra', pop: 9.4 },
  { name: 'Sumatera Selatan', island: 'Sumatra', pop: 9.0 },
  { name: 'Riau', island: 'Sumatra', pop: 6.9 },
  { name: 'Sumatera Barat', island: 'Sumatra', pop: 5.8 },
  { name: 'Kalimantan Barat', island: 'Kalimantan', pop: 5.8 },
  { name: 'Nusa Tenggara Timur', island: 'Nusa Tenggara', pop: 5.7 },
  { name: 'Nusa Tenggara Barat', island: 'Nusa Tenggara', pop: 5.6 },
  { name: 'Aceh', island: 'Sumatra', pop: 5.5 },
  { name: 'Bali', island: 'Bali', pop: 4.4 },
  { name: 'Kalimantan Selatan', island: 'Kalimantan', pop: 4.3 },
  { name: 'Kalimantan Timur', island: 'Kalimantan', pop: 4.0 },
  { name: 'DI Yogyakarta', island: 'Java', pop: 3.8 },
  { name: 'Jambi', island: 'Sumatra', pop: 3.6 },
  { name: 'Sulawesi Tengah', island: 'Sulawesi', pop: 3.1 },
  { name: 'Kalimantan Tengah', island: 'Kalimantan', pop: 2.8 },
  { name: 'Sulawesi Tenggara', island: 'Sulawesi', pop: 2.8 },
  { name: 'Sulawesi Utara', island: 'Sulawesi', pop: 2.7 },
  { name: 'Kepulauan Riau', island: 'Sumatra', pop: 2.2 },
  { name: 'Bengkulu', island: 'Sumatra', pop: 2.1 },
  { name: 'Maluku', island: 'Maluku', pop: 2.0 },
  { name: 'Sulawesi Barat', island: 'Sulawesi', pop: 1.6 },
  { name: 'Kepulauan Bangka Belitung', island: 'Sumatra', pop: 1.5 },
  { name: 'Maluku Utara', island: 'Maluku', pop: 1.4 },
  { name: 'Papua Pegunungan', island: 'Papua', pop: 1.4 },
  { name: 'Papua Tengah', island: 'Papua', pop: 1.3 },
  { name: 'Gorontalo', island: 'Sulawesi', pop: 1.2 },
  { name: 'Papua', island: 'Papua', pop: 1.1 },
  { name: 'Kalimantan Utara', island: 'Kalimantan', pop: 0.7 },
  { name: 'Papua Barat', island: 'Papua', pop: 0.6 },
  { name: 'Papua Barat Daya', island: 'Papua', pop: 0.6 },
  { name: 'Papua Selatan', island: 'Papua', pop: 0.5 },
];

// Headline figures shown on the overview and section pages.
// Every entry carries its source and year — views print them.
export const HEADLINES = {
  population: { value: '281.6', unit: 'million', note: 'Mid-year estimate, up from 270.2m at the 2020 census', source: 'BPS', year: 2024 },
  gdp: { value: 'Rp 22,139', unit: 'trillion', note: 'Nominal GDP; about Rp 78.6 million per person', source: 'BPS', year: 2024 },
  growth: { value: '5.03', unit: '%', note: 'Real GDP growth, year on year', source: 'BPS', year: 2024 },
  inflation: { value: '1.57', unit: '%', note: 'Consumer-price inflation, the lowest in a decade', source: 'BPS', year: 2024 },
  unemployment: { value: '4.91', unit: '%', note: 'Open unemployment rate, August survey', source: 'BPS', year: 2024 },
  poverty: { value: '8.57', unit: '%', note: 'About 24.1 million people below the poverty line (September)', source: 'BPS', year: 2024 },
  gini: { value: '0.38', unit: 'Gini', note: 'Income inequality ratio, March survey', source: 'BPS', year: 2024 },
  lifeExpectancy: { value: '74', unit: 'years', note: 'Life expectancy at birth', source: 'BPS', year: 2024 },
  literacy: { value: '98.7', unit: '%', note: 'Literacy rate, population aged 15 and over', source: 'BPS', year: 2023 },
  schooling: { value: '9.0', unit: 'years', note: 'Mean years of schooling, population aged 25 and over', source: 'BPS', year: 2024 },
  expectedSchooling: { value: '13.2', unit: 'years', note: 'Expected years of schooling for a child starting school today', source: 'BPS', year: 2024 },
  stunting: { value: '19.8', unit: '%', note: 'Stunting prevalence among children under five', source: 'Ministry of Health (SSGI)', year: 2024 },
  infantMortality: { value: '≈16', unit: 'per 1,000', note: 'Infant deaths per 1,000 live births (estimate)', source: 'BPS', year: 2024 },
  maternalMortality: { value: '189', unit: 'per 100,000', note: 'Maternal deaths per 100,000 live births', source: 'BPS', year: 2020 },
  exports: { value: 'US$ 264.7', unit: 'billion', note: 'Exports of goods; imports US$ 233.7 billion, surplus US$ 31.0 billion', source: 'BPS', year: 2024 },
  provinces: { value: '38', unit: 'provinces', note: 'Including the four new Papua provinces created in 2022', source: 'Ministry of Home Affairs', year: 2024 },
};

export const SOURCES = [
  { name: 'Statistics Indonesia (BPS)', what: 'Population, GDP, growth, inflation, unemployment, poverty, Gini, life expectancy, schooling and literacy figures on this site.', url: 'bps.go.id' },
  { name: 'Ministry of Health — SSGI', what: 'Stunting prevalence among children under five (2024).', url: 'kemkes.go.id' },
  { name: 'Ministry of Home Affairs', what: 'The list of 38 provinces and the 2022 creation of Papua Selatan, Papua Tengah, Papua Pegunungan and Papua Barat Daya.', url: 'kemendagri.go.id' },
  { name: '2020 Population Census (BPS)', what: 'The 270.2 million census count that anchors the 2015–2024 population series.', url: 'bps.go.id' },
];
