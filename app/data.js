// Nusantara Atlas — every figure on this site, with its source and year.
// Two totals for 2024 are both correct under their own method, so the site
// keeps them separate: BPS mid-year projection (281.6m) and UN/WDI estimate
// (283.5m). Figures derived from one base are labelled with that base and
// never mixed with the other. Full audit trail: work/research.md.

export const META = {
  name: 'Nusantara Atlas',
  tagline: 'Indonesia in figures',
  updated: '28 November 2026',
  year: 2024,
};

export const POP = {
  bps: { total: 281603800, label: '281.6m', growth: 1.04, density: 147, perCapitaRp: 78620000 },
  un: { total: 283487931, label: '283.5m', growth: 0.82, density: 149.8, perCapitaUsd: 4925 },
  urbanShare: 58.8,
  urbanCount: 166551891,
  medianAge: 30.1,
  sexRatio: 102,
  fertility: 2.11,
  javaShare: 55.7,
  lifeUn: 71.3,
  lifeBps: 74.15,
  landAreaKm2: 1904569,
  totalAreaKm2: 1916907,
  worldRank: 4,
  worldShare: 3.5,
  // Age structure is a 2025 UN estimate, labelled as such on the page.
  age2025: { young: 24.2, working: 68.3, older: 7.5 },
};

export const ECONOMY = {
  gdpRpTn: 22139.0,
  gdpUsdTn: 1.3963,
  gdpUsdLabel: 'US$1.40tn',
  perCapitaUsd: 4925,
  perCapitaRpM: 78.62,
  pppUsdTn: 4.66,
  pppPerCapitaUsd: 16472,
  growth2024: 5.03,
  inflationAvg: 2.18,
  inflationDecYoy: 1.57,
  sectors: [
    { label: 'Agriculture', value: 12.6 },
    { label: 'Industry', value: 39.3 },
    { label: 'Services', value: 43.8 },
  ],
  // WDI value-added shares exclude net taxes on products: 12.6+39.3+43.8 = 95.7.
  sectorRemainder: 4.3,
  debtImf: 40.2,
  debtCentral: 39.2,
  reservesUsdBn: 155.7,
  reservesMonths: 6.7,
  currentAccountUsdBn: -8.86,
  currentAccountPct: -0.64,
  fxAvg: 15855,
  gdpRank: 16,
  pppRank: 8,
};

export const JOBS = {
  unempFeb: 4.82,
  unempAug: 4.91,
  unempAugCount: 7.47,
  labourFeb: 149.38,
  labourAug: 152.11,
  employedFeb: 142.18,
  employedAug: 144.64,
  wageFeb: 3040000,
  wageAug: 3270000,
  informalAug: 57.95,
  informalAugCount: 83.83,
  formalAug: 42.05,
  povertyMar: 9.03,
  povertySep: 8.57,
  poorSep: 24.06,
  poorMar: 25.22,
  povertyUrban: 6.66,
  povertyRural: 11.34,
  povertyLineSep: 595242,
  foodLineSep: 443433,
  nonFoodLineSep: 151809,
  giniMar: 0.379,
  giniSep: 0.381,
  giniUrban: 0.402,
  giniRural: 0.308,
  extremeSep: 0.99,
  extremeSepCount: 2.78,
  umpHigh: { province: 'Jakarta', value: 5067381 },
  umpLow: { province: 'Central Java', value: 2036947 },
};

export const TRADE = {
  basis: 'goods',
  exportsUsdBn: 264.7,
  importsUsdBn: 233.7,
  balanceUsdBn: 31.0,
  exportsServicesUsdBn: 311.5,
  importsServicesUsdBn: 286.2,
  balanceServicesUsdBn: 25.3,
  commodities: [
    { label: 'Mineral fuels & oils (HS 27)', value: 55.52, share: 20.98 },
    { label: 'Fats & oils, mainly palm oil (HS 15)', value: 26.82, share: 10.13 },
    { label: 'Iron & steel (HS 72)', value: 25.8, share: 9.75 },
    { label: 'Nickel & articles (HS 75)', value: 7.99, share: 3.02 },
  ],
  partners: [
    { label: 'China', value: 62.3, share: 23.5 },
    { label: 'United States', value: 28.4, share: 10.7 },
    { label: 'India', value: 25.6, share: 9.7 },
    { label: 'Japan', value: 22.8, share: 8.6 },
  ],
};

export const HEALTH = {
  imr: 15.2,
  under5: 17.7,
  neonatal: 9.2,
  mmr: 140,
  mmrYear: 2023,
  spendPctGdp: 2.7,
  spendYear: 2023,
  physicians: 0.52,
  beds: 1.37,
  stunting: 19.8,
  stuntingSeries: [
    { year: 2013, value: 37.6 },
    { year: 2019, value: 27.7 },
    { year: 2021, value: 24.4 },
    { year: 2022, value: 21.6 },
    { year: 2023, value: 21.5 },
    { year: 2024, value: 19.8 },
  ],
  stuntingHigh: { province: 'Highland Papua', value: 40.0 },
  stuntingLow: { province: 'Bali', value: 8.7 },
  wasting: 7.4,
  overweight: 3.4,
};

export const EDUCATION = {
  hdi: 75.02,
  hdiPrev: 74.39,
  meanSchooling: 8.85,
  expectedSchooling: 13.21,
  literacyBps: 96.53,
  literacyYear: 2023,
  literacyWdi: 96.0,
  literacyWdiYear: 2020,
  enrolPrimary: 100.04,
  enrolSecondary: 97.17,
  enrolSecondaryYear: 2025,
  enrolTertiary: 44.88,
  enrolTertiaryYear: 2023,
  spendPctGdp: 1.28,
  spendYear: 2023,
  lowerSecondary: 56.67,
  lowerSecondaryYear: 2023,
};

export const REGIONS = [
  { rank: 1, province: 'West Java', pop: 50345200, grdpPc: 56.082, totalGrDP: 'Rp2,823tn (derived)' },
  { rank: 2, province: 'East Java', pop: 41814500, grdpPc: 75.77, totalGrDP: 'Rp3,168.29tn' },
  { rank: 3, province: 'Central Java', pop: 37892300, grdpPc: 47.97, totalGrDP: null },
  { rank: 4, province: 'North Sumatra', pop: 15588500, grdpPc: 73.575, totalGrDP: null },
  { rank: 5, province: 'Banten', pop: 11834087, grdpPc: 70.276, totalGrDP: null },
  { rank: 6, province: 'Jakarta', pop: 11135191, grdpPc: 344.383, totalGrDP: null },
  { rank: 7, province: 'South Sulawesi', pop: 9463400, grdpPc: 73.573, totalGrDP: null },
  { rank: 8, province: 'Lampung', pop: 9419600, grdpPc: 51.387, totalGrDP: null },
  { rank: 9, province: 'South Sumatra', pop: 8837300, grdpPc: 75.132, totalGrDP: null },
  { rank: 10, province: 'Riau', pop: 6728100, grdpPc: 165.35, totalGrDP: null },
];

export const REGION_NOTES = {
  top10SumM: 203.06,
  top10Share: 72.1,
  highest: { province: 'Jakarta', value: 344.383 },
  lowest: { province: 'Highland Papua', value: 18.105 },
  secondLowest: { province: 'East Nusa Tenggara', value: 24.303 },
  eastJavaGrowth: 4.93,
};

export const SERIES = {
  years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
  population: [261799249, 264627418, 267346658, 269951846, 272489381, 274814866, 276758053, 278830529, 281190067, 283487931],
  growth: [4.88, 5.03, 5.07, 5.17, 5.02, -2.07, 3.7, 5.31, 5.05, 5.03],
  poverty: [11.22, 10.86, 10.64, 9.82, 9.41, 9.78, 10.14, 9.54, 9.36, 9.03],
  inflation: [6.36, 3.53, 3.81, 3.2, 3.03, 1.92, 1.56, 4.21, 3.67, 2.18],
};

export const SOURCES = [
  { name: 'BPS — Statistics Indonesia, Economic Growth Q4-2024', release: 'BRS No. 17/02/Th. XXVIII, 5 Feb 2025', what: 'GDP Rp22,139tn; growth 5.03%; GDP per capita Rp78.62m' },
  { name: 'BPS, Human Development Index 2024', release: 'BRS No. 85/11/Th. XXVII, 15 Nov 2024', what: 'HDI 75.02; life expectancy (BPS) 74.15; mean schooling 8.85; expected schooling 13.21' },
  { name: 'BPS, Labour Situation Aug 2024', release: 'BRS No. 83/11/Th. XXVII, 5 Nov 2024', what: 'Unemployment 4.91%; labour force 152.11m; wage Rp3.27m; informal 57.95%' },
  { name: 'BPS, Labour Situation Feb 2024', release: 'BRS No. 36/05/Th. XXVII, 6 May 2024', what: 'Unemployment 4.82%; labour force 149.38m; wage Rp3.04m; working-age 214.00m' },
  { name: 'BPS, Poverty Profile Sep 2024', release: 'BRS No. 07/01/Th. XXVIII, 15 Jan 2025', what: 'Poverty 8.57% (Sep) / 9.03% (Mar); 24.06m poor; poverty line Rp595,242; urban 6.66% / rural 11.34%' },
  { name: 'BPS, Poverty Profile Mar 2025', release: 'BRS No. 63/07/Th. XXVIII, 25 Jul 2025', what: 'Extreme poverty Sep 2024: 0.99% (2.78m people)' },
  { name: 'BPS population projection via UNdata', release: '2020 census base, 2020–2050 projection', what: 'Population 2024 (BPS) 281,603,800; sex ratio 102' },
  { name: 'BPS, GRDP of Provinces 2021–2025', release: 'Pub. No. 07100.26001, 13 Apr 2026', what: 'GRDP per capita by province, via InvestinAsia transcription' },
  { name: 'World Bank, World Development Indicators', release: 'Vintage updated 11 Nov 2026', what: 'Population 283.5m (SP.POP.TOTL); GDP US$1.40tn; GDP per capita US$4,925; PPP US$4.66tn; inflation 2.18%; density 149.8; urban 58.8%; trade (goods); health & education indicators' },
  { name: 'UN World Population Prospects 2024 (via WDI / Worldometer)', release: '2024 revision', what: 'Growth 0.82%; median age 30.1; fertility 2.11; life expectancy (UN) 71.3; urban 166.6m' },
  { name: 'IMF, general government gross debt (via FRED GGGDTAIDA188N)', release: '2024', what: 'Government debt 40.2% of GDP' },
  { name: 'Ministry of Finance / CEIC', release: 'Dec 2024', what: 'Central government debt 39.2% of GDP' },
  { name: 'Bank Indonesia, Economic Report on Indonesia 2024', release: '2024', what: 'FX reserves US$155.7bn (end-Dec 2024), 6.7 months of imports' },
  { name: 'Ministry of Health, SSGI 2024 (via UNICEF Nutrition Updates Vol. 6)', release: '27 May 2025', what: 'Stunting 19.8% (2013–2024 series); wasting 7.4%; overweight 3.4%' },
  { name: 'WageIndicator, Minimum Wage Update in Indonesia', release: '1 Jan 2024', what: 'UMP 2024: Jakarta Rp5,067,381 (highest); Central Java Rp2,036,947 (lowest)' },
  { name: 'BPS trade tables via TradeImex / Seair (citing bps.go.id)', release: '2024', what: 'Top export commodities and destinations; values cross-checked against the WDI goods total' },
  { name: 'Wikidata republication of BPS province populations', release: 'Data 11 Nov 2026', what: 'Top-10 province populations 2024; cross-checked against the national total' },
];
