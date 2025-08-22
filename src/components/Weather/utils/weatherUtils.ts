// src/components/Weather/utils/weatherUtils.ts
export const getWeatherDescription = (code: number): string => {
	const weatherCodes: { [key: number]: string } = {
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
	return weatherCodes[code] || 'Unknown';
};

export const getWeatherIcon = (code: number): string => {
	const iconMap: { [key: number]: string } = {
		0: '/icons/clear.png',
		1: '/icons/mainly-clear.png',
		2: '/icons/partly-cloudy.png',
		3: '/icons/overcast.png',
		45: '/icons/fog.png',
		48: '/icons/rime-fog.png',
		51: '/icons/drizzle.png',
		53: '/icons/drizzle.png',
		55: '/icons/drizzle.png',
		56: '/icons/freezing-drizzle.png',
		57: '/icons/freezing-drizzle.png',
		61: '/icons/rain.png',
		63: '/icons/rain.png',
		65: '/icons/rain.png',
		66: '/icons/freezing-rain.png',
		67: '/icons/freezing-rain.png',
		71: '/icons/snow.png',
		73: '/icons/snow.png',
		75: '/icons/snow.png',
		77: '/icons/snow-grains.png',
		80: '/icons/rain-showers.png',
		81: '/icons/rain-showers.png',
		82: '/icons/rain-showers.png',
		85: '/icons/snow-showers.png',
		86: '/icons/snow-showers.png',
		95: '/icons/thunderstorm.png',
		96: '/icons/thunderstorm-hail.png',
		99: '/icons/thunderstorm-hail.png',
	};
	return iconMap[code] || '/icons/unknown.png';
};

export const getWeatherAnimation = (code: number): string => {
	const animationMap: { [key: number]: string } = {
		// Rain animations
		51: 'rain',
		53: 'rain',
		55: 'rain',
		56: 'rain',
		57: 'rain',
		61: 'rain',
		63: 'rain',
		65: 'rain',
		66: 'rain',
		67: 'rain',
		80: 'rain',
		81: 'rain',
		82: 'rain',
		// Fog animations
		45: 'fog',
		48: 'fog',
		// Snow animations
		71: 'snow',
		73: 'snow',
		75: 'snow',
		77: 'snow',
		85: 'snow',
		86: 'snow',
		// No animation for others
		0: '',
		1: '',
		2: '',
		3: '',
		95: '',
		96: '',
		99: '',
	};
	return animationMap[code] || '';
};
