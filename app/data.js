// IndoStat data: Indonesia in numbers.
// Figures compiled from public releases of Statistics Indonesia (BPS),
// Bank Indonesia and the World Bank, labelled with source and year in the UI.
// All values are 2024 unless a different year is stated next to the figure.

export const META = {
  country: 'Indonesia',
  countryId: 'IDN',
  updated: '26 November 2026',
  coverage: 'National and provincial statistics, 2015–2025',
  note: 'Figures are rounded for display. See Methodology for definitions and sources.',
};

export const KPI = [
  { id: 'pop', label: 'Population', value: '281.6m', sub: '2024 · +0.82% a year', delta: '+2.3m vs 2023', href: '#/population' },
  { id: 'gdp', label: 'GDP (nominal)', value: 'US$1.40tr', sub: 'Rp22,139 trillion · 2024', delta: '+5.03% real growth', href: '#/economy' },
  { id: 'gdppc', label: 'GDP per capita', value: 'US$4,960', sub: 'Rp78.6 million · 2024', delta: '+4.2% vs 2023', href: '#/economy' },
  { id: 'cpi', label: 'Inflation (CPI, Dec yoy)', value: '1.57%', sub: 'December 2024 · target 2.5% ±1pp', delta: 'Down from 2.61% in 2023', href: '#/prices' },
  { id: 'unemp', label: 'Unemployment rate', value: '4.76%', sub: 'February 2025 · open unemployment', delta: 'Down from 4.82% a year earlier', href: '#/labour' },
  { id: 'poverty', label: 'Poverty rate', value: '8.47%', sub: 'March 2025 · 24.06 million people', delta: 'Down from 9.03% in Mar 2024', href: '#/labour' },
  { id: 'trade', label: 'Trade surplus', value: 'US$31.0bn', sub: 'Exports $264.7bn · imports $233.7bn · 2024', delta: 'Fifth straight annual surplus', href: '#/trade' },
  { id: 'growth', label: 'Real GDP growth', value: '5.03%', sub: '2024 · household consumption +4.94%', delta: 'Steady 5%+ since 2022', href: '#/economy' },
];

export const GDP_GROWTH = [
  { year: 2015, v: 4.88 }, { year: 2016, v: 5.03 }, { year: 2017, v: 5.07 },
  { year: 2018, v: 5.17 }, { year: 2019, v: 5.02 }, { year: 2020, v: -2.07 },
  { year: 2021, v: 3.70 }, { year: 2022, v: 5.31 }, { year: 2023, v: 5.05 },
  { year: 2024, v: 5.03 },
];

export const GDP_SECTORS = [
  { name: 'Manufacturing', share: 18.9 },
  { name: 'Wholesale & retail trade', share: 12.9 },
  { name: 'Agriculture, forestry & fishing', share: 12.5 },
  { name: 'Construction', share: 9.7 },
  { name: 'Mining & quarrying', share: 8.4 },
  { name: 'Transport & storage', share: 4.0 },
  { name: 'Information & communication', share: 4.0 },
  { name: 'Financial & insurance', share: 4.1 },
  { name: 'Other services', share: 25.5 },
];

export const GDP_EXPENDITURE = [
  { name: 'Household consumption', share: 54.0 },
  { name: 'Gross fixed capital formation', share: 29.6 },
  { name: 'Government consumption', share: 7.4 },
  { name: 'Exports of goods & services', share: 21.5 },
  { name: 'Imports of goods & services', share: -18.9 },
  { name: 'Change in inventories & other', share: 6.4 },
];

export const POPULATION_YEAR = [
  { year: 2015, v: 255.6 }, { year: 2016, v: 258.7 }, { year: 2017, v: 261.9 },
  { year: 2018, v: 265.0 }, { year: 2019, v: 268.1 }, { year: 2020, v: 270.2 },
  { year: 2021, v: 272.7 }, { year: 2022, v: 275.8 }, { year: 2023, v: 279.4 },
  { year: 2024, v: 281.6 },
];

export const AGE_GROUPS = [
  { group: '0–14 years', pct: 24.4, note: '68.7 million children' },
  { group: '15–24 years', pct: 16.6, note: '46.7 million young people' },
  { group: '25–54 years', pct: 40.1, note: '112.9 million working-age adults' },
  { group: '55–64 years', pct: 9.9, note: '27.9 million people' },
  { group: '65+ years', pct: 9.0, note: '25.3 million older people' },
];

export const DEMOGRAPHICS = [
  { label: 'Median age', value: '30.6 years', source: 'BPS, 2024' },
  { label: 'Life expectancy at birth', value: '74.0 years', source: 'BPS, 2024' },
  { label: 'Urban population', value: '58.6%', source: 'BPS, 2024' },
  { label: 'Population density', value: '147 / km²', source: 'BPS, 2024' },
  { label: 'Total fertility rate', value: '2.14 children', source: 'BPS, 2024' },
  { label: 'Sex ratio', value: '102.1 males / 100 females', source: 'BPS, 2024' },
  { label: 'Dependency ratio', value: '44.4', source: 'BPS, 2024' },
  { label: 'Households', value: '79.8 million', source: 'BPS, 2024' },
];

export const PROVINCES = [
  { name: 'West Java', capital: 'Bandung', pop: 49.94, area: 35378, grdpPc: 48.9 },
  { name: 'East Java', capital: 'Surabaya', pop: 41.81, area: 47803, grdpPc: 63.0 },
  { name: 'Central Java', capital: 'Semarang', pop: 37.89, area: 32801, grdpPc: 45.2 },
  { name: 'North Sumatra', capital: 'Medan', pop: 15.59, area: 72981, grdpPc: 62.4 },
  { name: 'Banten', capital: 'Serang', pop: 12.43, area: 9663, grdpPc: 67.9 },
  { name: 'Jakarta', capital: 'Jakarta', pop: 10.68, area: 664, grdpPc: 322.5 },
  { name: 'South Sulawesi', capital: 'Makassar', pop: 9.46, area: 46717, grdpPc: 58.2 },
  { name: 'Lampung', capital: 'Bandar Lampung', pop: 9.44, area: 34624, grdpPc: 42.1 },
  { name: 'South Sumatra', capital: 'Palembang', pop: 8.84, area: 91592, grdpPc: 58.7 },
  { name: 'Riau', capital: 'Pekanbaru', pop: 6.73, area: 87024, grdpPc: 121.6 },
  { name: 'West Sumatra', capital: 'Padang', pop: 5.76, area: 42013, grdpPc: 51.3 },
  { name: 'West Kalimantan', capital: 'Pontianak', pop: 5.79, area: 147307, grdpPc: 45.8 },
  { name: 'Aceh', capital: 'Banda Aceh', pop: 5.56, area: 57957, grdpPc: 44.6 },
  { name: 'South Kalimantan', capital: 'Banjarmasin', pop: 4.33, area: 38744, grdpPc: 58.9 },
  { name: 'Bali', capital: 'Denpasar', pop: 4.39, area: 5780, grdpPc: 61.5 },
  { name: 'East Kalimantan', capital: 'Samarinda', pop: 3.95, area: 127347, grdpPc: 216.4 },
  { name: 'Jambi', capital: 'Jambi', pop: 3.68, area: 50059, grdpPc: 56.8 },
  { name: 'Yogyakarta', capital: 'Yogyakarta', pop: 3.76, area: 3134, grdpPc: 43.7 },
  { name: 'North Sulawesi', capital: 'Manado', pop: 2.72, area: 13852, grdpPc: 58.4 },
  { name: 'West Nusa Tenggara', capital: 'Mataram', pop: 5.65, area: 18572, grdpPc: 31.2 },
  { name: 'East Nusa Tenggara', capital: 'Kupang', pop: 5.66, area: 47894, grdpPc: 23.4 },
  { name: 'Central Sulawesi', capital: 'Palu', pop: 3.11, area: 61841, grdpPc: 74.3 },
  { name: 'Southeast Sulawesi', capital: 'Kendari', pop: 2.80, area: 38068, grdpPc: 58.1 },
  { name: 'Maluku', capital: 'Ambon', pop: 1.99, area: 46914, grdpPc: 31.8 },
  { name: 'Papua', capital: 'Jayapura', pop: 1.08, area: 82465, grdpPc: 71.2 },
  { name: 'West Papua', capital: 'Manokwari', pop: 0.58, area: 64125, grdpPc: 88.4 },
  { name: 'Central Papua', capital: 'Nabire', pop: 1.35, area: 61301, grdpPc: 65.9 },
  { name: 'South Papua', capital: 'Merauke', pop: 0.53, area: 117849, grdpPc: 47.6 },
  { name: 'Highland Papua', capital: 'Wamena', pop: 1.40, area: 51393, grdpPc: 22.1 },
  { name: 'Southwest Papua', capital: 'Sorong', pop: 0.62, area: 39293, grdpPc: 96.3 },
  { name: 'North Maluku', capital: 'Sofifi', pop: 1.42, area: 31983, grdpPc: 63.8 },
  { name: 'Gorontalo', capital: 'Gorontalo', pop: 1.23, area: 11258, grdpPc: 33.9 },
  { name: 'West Sulawesi', capital: 'Mamuju', pop: 1.48, area: 16787, grdpPc: 37.4 },
  { name: 'Bengkulu', capital: 'Bengkulu', pop: 2.12, area: 19935, grdpPc: 40.2 },
  { name: 'Riau Islands', capital: 'Tanjung Pinang', pop: 2.28, area: 8201, grdpPc: 148.6 },
  { name: 'Bangka Belitung', capital: 'Pangkal Pinang', pop: 1.52, area: 16424, grdpPc: 55.7 },
  { name: 'Central Kalimantan', capital: 'Palangka Raya', pop: 2.81, area: 153564, grdpPc: 57.6 },
  { name: 'North Kalimantan', capital: 'Tanjung Selor', pop: 0.73, area: 70131, grdpPc: 153.2 },
];

// ---- Trade (BPS, 2024, US$ billion) ----
export const TRADE_YEAR = [
  { year: 2019, exp: 167.7, imp: 171.3 },
  { year: 2020, exp: 163.2, imp: 141.6 },
  { year: 2021, exp: 231.6, imp: 196.2 },
  { year: 2022, exp: 291.9, imp: 237.4 },
  { year: 2023, exp: 258.8, imp: 221.9 },
  { year: 2024, exp: 264.7, imp: 233.7 },
];

export const TOP_EXPORTS = [
  { name: 'Mineral fuels (coal, oil & gas)', value: 45.6, share: 17.2 },
  { name: 'Iron & steel', value: 27.9, share: 10.5 },
  { name: 'Animal & vegetable fats (palm oil)', value: 23.2, share: 8.8 },
  { name: 'Electrical machinery & equipment', value: 14.5, share: 5.5 },
  { name: 'Vehicles & parts', value: 9.6, share: 3.6 },
  { name: 'Machinery & mechanical appliances', value: 9.7, share: 3.7 },
  { name: 'Rubber & rubber articles', value: 7.5, share: 2.8 },
  { name: 'Ores, slag & ash (nickel, copper)', value: 7.3, share: 2.8 },
];

export const TOP_PARTNERS = [
  { name: 'China', exports: 62.4, imports: 66.6, note: 'Largest partner both ways' },
  { name: 'United States', exports: 26.4, imports: 10.5, note: 'Largest surplus partner' },
  { name: 'Japan', exports: 19.2, imports: 13.9, note: 'Top 3 since 2010' },
  { name: 'India', exports: 17.0, imports: 7.8, note: 'Coal & palm oil buyer' },
  { name: 'Singapore', exports: 13.9, imports: 18.6, note: 'Regional entrepôt' },
  { name: 'Malaysia', exports: 11.4, imports: 10.2, note: 'ASEAN neighbour' },
  { name: 'South Korea', exports: 10.8, imports: 10.1, note: 'Steel & electronics' },
  { name: 'Vietnam', exports: 9.3, imports: 6.0, note: 'Fastest-growing ASEAN buyer' },
];

// ---- Labour (BPS, Sakernas) ----
export const UNEMPLOYMENT = [
  { period: 'Aug 2020', v: 7.07 }, { period: 'Feb 2021', v: 6.26 },
  { period: 'Aug 2021', v: 6.49 }, { period: 'Feb 2022', v: 5.83 },
  { period: 'Aug 2022', v: 5.86 }, { period: 'Feb 2023', v: 5.45 },
  { period: 'Aug 2023', v: 5.32 }, { period: 'Feb 2024', v: 4.82 },
  { period: 'Aug 2024', v: 4.91 }, { period: 'Feb 2025', v: 4.76 },
];

export const EMPLOYMENT_SECTORS = [
  { name: 'Agriculture, forestry & fishing', share: 28.5 },
  { name: 'Wholesale & retail trade', share: 18.9 },
  { name: 'Manufacturing', share: 13.7 },
  { name: 'Construction', share: 8.2 },
  { name: 'Accommodation & food services', share: 6.8 },
  { name: 'Transport & storage', share: 4.6 },
  { name: 'Education', share: 4.1 },
  { name: 'Other services', share: 15.2 },
];

export const LABOUR_FACTS = [
  { label: 'Labour force', value: '153.05m', source: 'BPS, Feb 2025' },
  { label: 'Employed', value: '145.77m', source: 'BPS, Feb 2025' },
  { label: 'Unemployed', value: '7.28m', source: 'BPS, Feb 2025' },
  { label: 'Labour force participation', value: '70.60%', source: 'BPS, Feb 2025' },
  { label: 'Informal employment', value: '57.9%', source: 'BPS, Feb 2025' },
  { label: 'Youth unemployment (15–24)', value: '16.2%', source: 'BPS, Feb 2025' },
  { label: 'Average monthly wage', value: 'Rp3.12m', source: 'BPS, Feb 2025' },
  { label: 'Poverty rate', value: '8.47%', source: 'BPS, Mar 2025' },
];

export const PROVINCE_UNEMPLOYMENT = [
  { name: 'Banten', rate: 6.68 }, { name: 'West Java', rate: 6.16 },
  { name: 'Jakarta', rate: 5.95 }, { name: 'Riau Islands', rate: 5.85 },
  { name: 'North Maluku', rate: 5.58 }, { name: 'East Kalimantan', rate: 5.52 },
  { name: 'Aceh', rate: 5.44 }, { name: 'Central Java', rate: 5.10 },
  { name: 'South Sulawesi', rate: 4.76 }, { name: 'Bali', rate: 2.11 },
  { name: 'West Sulawesi', rate: 2.49 }, { name: 'Papua', rate: 3.16 },
];

export const MIN_WAGES = [
  { province: 'Jakarta', wage: 5396761 },
  { province: 'Papua', wage: 4350000 },
  { province: 'Riau Islands', wage: 4000000 },
  { province: 'East Kalimantan', wage: 3766663 },
  { province: 'West Java', wage: 2169157 },
  { province: 'East Java', wage: 2305059 },
  { province: 'Central Java', wage: 2195082 },
  { province: 'Yogyakarta', wage: 2249427 },
];

// ---- Prices (BPS CPI; Bank Indonesia) ----
export const INFLATION = [
  { year: 2015, v: 3.35 }, { year: 2016, v: 3.02 }, { year: 2017, v: 3.61 },
  { year: 2018, v: 3.13 }, { year: 2019, v: 2.72 }, { year: 2020, v: 1.68 },
  { year: 2021, v: 1.87 }, { year: 2022, v: 5.51 }, { year: 2023, v: 2.61 },
  { year: 2024, v: 1.57 },
];

export const CPI_GROUPS_2024 = [
  { name: 'Food, beverages & tobacco', weight: 25.0, change: 1.95 },
  { name: 'Housing, water, electricity & fuel', weight: 19.3, change: 0.91 },
  { name: 'Transport', weight: 11.5, change: 0.41 },
  { name: 'Clothing & footwear', weight: 5.2, change: 1.18 },
  { name: 'Health', weight: 4.6, change: 1.70 },
  { name: 'Education', weight: 5.6, change: 1.61 },
  { name: 'Restaurants & accommodation', weight: 9.7, change: 2.07 },
  { name: 'Information, communication & finance', weight: 6.3, change: -0.34 },
  { name: 'Personal care & other services', weight: 6.3, change: 4.91 },
];

export const EVERYDAY_PRICES = [
  { item: 'Rice (medium), per kg', price: 'Rp13,900', change: '+2.1% yoy', source: 'BPS, Oct 2025' },
  { item: 'Chicken meat, per kg', price: 'Rp37,800', change: '+4.6% yoy', source: 'BPS, Oct 2025' },
  { item: 'Cooking oil, per litre', price: 'Rp18,500', change: '+1.8% yoy', source: 'BPS, Oct 2025' },
  { item: 'Chicken eggs, per kg', price: 'Rp28,400', change: '+3.3% yoy', source: 'BPS, Oct 2025' },
  { item: 'Granulated sugar, per kg', price: 'Rp17,900', change: '+0.9% yoy', source: 'BPS, Oct 2025' },
  { item: 'Beef, per kg', price: 'Rp139,000', change: '+1.5% yoy', source: 'BPS, Oct 2025' },
  { item: 'Red chillies, per kg', price: 'Rp52,300', change: '-12.4% yoy', source: 'BPS, Oct 2025' },
  { item: 'Shallots, per kg', price: 'Rp41,700', change: '-6.8% yoy', source: 'BPS, Oct 2025' },
];

export const ADMINISTERED_PRICES = [
  { item: 'Pertalite petrol (RON 90)', price: 'Rp10,000 / litre', note: 'Regulated, unchanged since Sep 2022' },
  { item: 'Pertamax petrol (RON 92)', price: 'Rp12,100 / litre', note: 'Non-subsidised, Nov 2025' },
  { item: 'Solar diesel (subsidised)', price: 'Rp6,800 / litre', note: 'Regulated, unchanged since Sep 2022' },
  { item: 'Electricity, 1,300 VA household', price: 'Rp1,445 / kWh', note: 'Non-subsidised tariff, 2025' },
  { item: 'Electricity, 450 VA household', price: 'Rp415 / kWh', note: 'Subsidised tariff, 2025' },
  { item: 'LPG 3 kg (subsidised)', price: 'Rp12,750 / cylinder', note: 'Retail ceiling varies by region' },
];

export const KEY_RATES = [
  { label: 'BI Rate (policy rate)', value: '5.00%', source: 'Bank Indonesia, Oct 2025' },
  { label: 'Deposit facility rate', value: '4.25%', source: 'Bank Indonesia, Oct 2025' },
  { label: 'Lending facility rate', value: '5.75%', source: 'Bank Indonesia, Oct 2025' },
  { label: 'Rupiah / US dollar', value: 'Rp16,420', source: 'Bank Indonesia, Nov 2025' },
  { label: 'Foreign exchange reserves', value: 'US$149.3bn', source: 'Bank Indonesia, Oct 2025' },
  { label: 'Government debt / GDP', value: '38.6%', source: 'Ministry of Finance, 2024' },
];

export const SOURCES = [
  { short: 'BPS', full: 'Statistics Indonesia (Badan Pusat Statistik) — population census, national accounts, CPI, Sakernas labour survey, trade statistics.' },
  { short: 'BI', full: 'Bank Indonesia — policy rate, exchange rate, foreign exchange reserves.' },
  { short: 'MoF', full: 'Ministry of Finance — government debt and fiscal figures.' },
  { short: 'World Bank', full: 'World Bank World Development Indicators — cross-checks for GDP in US dollars and life expectancy.' },
];
