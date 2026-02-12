export interface CountryStats {
    country: string;
    code: string;
    flag: string;
    confirmed: number;
    deaths: number;
    recovered: number;
    active: number;
    lastUpdated: string;
    trend: 'up' | 'down' | 'stable';
    history: { date: string; confirmed: number; deaths: number; recovered: number }[];
}

export const covidData: CountryStats[] = [
    {
        country: "Global",
        code: "GLOBAL",
        flag: "🌎",
        confirmed: 775567823,
        deaths: 7045321,
        recovered: 750234120,
        active: 18288382,
        lastUpdated: "2026-02-12",
        trend: 'up',
        history: [
            { date: "Feb 06", confirmed: 775200000, deaths: 7040000, recovered: 749000000 },
            { date: "Feb 07", confirmed: 775300000, deaths: 7041000, recovered: 749200000 },
            { date: "Feb 08", confirmed: 775400000, deaths: 7042000, recovered: 749500000 },
            { date: "Feb 09", confirmed: 775500000, deaths: 7043000, recovered: 749800000 },
            { date: "Feb 10", confirmed: 775530000, deaths: 7044000, recovered: 750000000 },
            { date: "Feb 11", confirmed: 775560000, deaths: 7045000, recovered: 750200000 },
            { date: "Feb 12", confirmed: 775567823, deaths: 7045321, recovered: 750234120 },
        ]
    },
    {
        country: "United States",
        code: "US",
        flag: "🇺🇸",
        confirmed: 111820452,
        deaths: 1219485,
        recovered: 108420100,
        active: 2180867,
        lastUpdated: "2026-02-12",
        trend: 'down',
        history: [
            { date: "Feb 06", confirmed: 111800000, deaths: 1219000, recovered: 108400000 },
            { date: "Feb 12", confirmed: 111820452, deaths: 1219485, recovered: 108420100 },
        ]
    },
    {
        country: "India",
        code: "IN",
        flag: "🇮🇳",
        confirmed: 45035493,
        deaths: 533547,
        recovered: 44501230,
        active: 716,
        lastUpdated: "2026-02-12",
        trend: 'stable',
        history: [
            { date: "Feb 06", confirmed: 45030000, deaths: 533500, recovered: 44500000 },
            { date: "Feb 12", confirmed: 45035493, deaths: 533547, recovered: 44501230 },
        ]
    },
    {
        country: "France",
        code: "FR",
        flag: "🇫🇷",
        confirmed: 40138566,
        deaths: 167642,
        recovered: 39950200,
        active: 20724,
        lastUpdated: "2026-02-12",
        trend: 'up',
        history: [
            { date: "Feb 06", confirmed: 40100000, deaths: 167600, recovered: 39950000 },
            { date: "Feb 12", confirmed: 40138566, deaths: 167642, recovered: 39950200 },
        ]
    },
    {
        country: "Brazil",
        code: "BR",
        flag: "🇧🇷",
        confirmed: 38743918,
        deaths: 711380,
        recovered: 38000500,
        active: 32038,
        lastUpdated: "2026-02-12",
        trend: 'up',
        history: [
            { date: "Feb 06", confirmed: 38700000, deaths: 711000, recovered: 38000000 },
            { date: "Feb 12", confirmed: 38743918, deaths: 711380, recovered: 38000500 },
        ]
    },
    {
        country: "United Kingdom",
        code: "GB",
        flag: "🇬🇧",
        confirmed: 24910387,
        deaths: 232112,
        recovered: 24650000,
        active: 28275,
        lastUpdated: "2026-02-12",
        trend: 'down',
        history: [
            { date: "Feb 06", confirmed: 24900000, deaths: 232100, recovered: 24650000 },
            { date: "Feb 12", confirmed: 24910387, deaths: 232112, recovered: 24650000 },
        ]
    }
];
