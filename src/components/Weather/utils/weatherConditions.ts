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
	{ codes: [0, 1], color: '#65a7de' }, // Clear
	{ codes: [2, 3, 45, 48], color: '#9caebf' }, // Cloudy
	{ codes: [51, 53, 55, 61, 63, 65, 80, 81, 82], color: '#4a90e2' }, // Rain
	{ codes: [71, 73, 75, 77, 85, 86], color: '#e0f7fa' }, // Snow
	{ codes: [95, 96, 99], color: '#4a4a4a' }, // Storm
];
