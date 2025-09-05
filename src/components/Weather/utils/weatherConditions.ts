// src/components/Weather/utils/weatherConditions.ts
export const WeatherConditions = {
	clear: [0, 1],
	partlyCloudy: [2],
	cloudy: [3, 45, 48],
	rain: [51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82],
	snow: [71, 73, 75, 77, 85, 86],
	storm: [95, 96, 99],
};

export const WEATHER_COLOR_MAP: {
	codes: number[];
	color: string;
}[] = [
	{ codes: [0, 1, 2], color: '#65a7de' }, // Clear
	// { codes: [3], color: '#828dab' }, // Overcast
	{ codes: [3], color: '#5a96c7' }, // Overcast
	{ codes: [45, 48], color: '#9caebf' }, // Cloudy
	{ codes: [51, 53, 55, 61, 63, 65, 80, 81, 82], color: '#4a90e2' }, // Rain
	{ codes: [71, 73, 75, 77, 85, 86], color: '#bccccc' }, // Snow
	{ codes: [65, 95, 96, 99], color: '#4a4a4a' }, // Storm
];

export const weatherCodes: { [key: number]: string } = {
	0: 'Clear sky',
	1: 'Mainly clear',
	2: 'Partly cloudy',
	3: 'Overcast',
	45: 'Fog',
	48: 'Depositing rime fog',
	51: 'Light drizzle',
	53: 'Moderate drizzle',
	55: 'Dense drizzle',
	56: 'Light freezing drizzle',
	57: 'Dense freezing drizzle',
	61: 'Slight rain',
	63: 'Moderate rain',
	65: 'Heavy rain',
	66: 'Light freezing rain',
	67: 'Heavy freezing rain',
	71: 'Slight snow fall',
	73: 'Moderate snow fall',
	75: 'Heavy snow fall',
	77: 'Snow grains',
	80: 'Slight rain showers',
	81: 'Moderate rain showers',
	82: 'Violent rain showers',
	85: 'Slight snow showers',
	86: 'Heavy snow showers',
	95: 'Slight or moderate thunderstorm',
	96: 'Thunderstorm with slight hail',
	99: 'Thunderstorm with heavy hail',
};
