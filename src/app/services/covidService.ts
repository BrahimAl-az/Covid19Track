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

const API_BASE = 'https://disease.sh/v3/covid-19';

export const covidService = {
    async getGlobalData(): Promise<CountryStats> {
        const response = await fetch(`${API_BASE}/all`);
        const data = await response.json();

        // Fetch historical data for global
        const histResponse = await fetch(`${API_BASE}/historical/all?lastdays=14`);
        const histData = await histResponse.json();

        const history = Object.keys(histData.cases).map(date => ({
            date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: '2-digit' }),
            confirmed: histData.cases[date],
            deaths: histData.deaths[date],
            recovered: histData.recovered[date] || 0
        }));

        return {
            country: 'Global',
            code: 'GLOBAL',
            flag: '🌎',
            confirmed: data.cases,
            deaths: data.deaths,
            recovered: data.recovered,
            active: data.active,
            lastUpdated: new Date(data.updated).toISOString().split('T')[0],
            trend: 'up',
            history
        };
    },

    async getAllCountriesData(): Promise<CountryStats[]> {
        const response = await fetch(`${API_BASE}/countries`);
        const data = await response.json();

        // We only fetch history for the selected country to save bandwidth
        return data.map((c: any) => ({
            country: c.country,
            code: c.countryInfo.iso2 || c.country,
            flag: c.countryInfo.flag,
            confirmed: c.cases,
            deaths: c.deaths,
            recovered: c.recovered,
            active: c.active,
            lastUpdated: new Date(c.updated).toISOString().split('T')[0],
            trend: c.todayCases > 0 ? 'up' : 'stable',
            history: [] // Historical data populated on demand
        }));
    },

    async getCountryHistory(countryCode: string): Promise<{ date: string; confirmed: number; deaths: number; recovered: number }[]> {
        if (countryCode === 'GLOBAL') {
            const histResponse = await fetch(`${API_BASE}/historical/all?lastdays=14`);
            const histData = await histResponse.json();
            return Object.keys(histData.cases).map(date => ({
                date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: '2-digit' }),
                confirmed: histData.cases[date],
                deaths: histData.deaths[date],
                recovered: histData.recovered[date] || 0
            }));
        }

        try {
            const response = await fetch(`${API_BASE}/historical/${countryCode}?lastdays=14`);
            if (!response.ok) return [];
            const data = await response.json();
            const timeline = data.timeline;

            return Object.keys(timeline.cases).map(date => ({
                date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: '2-digit' }),
                confirmed: timeline.cases[date],
                deaths: timeline.deaths[date],
                recovered: timeline.recovered[date] || 0
            }));
        } catch (e) {
            console.error('History fetch failed', e);
            return [];
        }
    }
};
