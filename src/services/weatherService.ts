// src/services/weatherService.ts
import axios from 'axios';
import { fetchWeatherApi } from 'openmeteo';

interface WeatherData {
	current: {
		time: string;
		windSpeed10m: number;
		windDirection10m: number;
		temperature2m: number;
		relativeHumidity2m: number;
		apparentTemperature: number;
		isDay: number;
		precipitation: number;
		rain: number;
		showers: number;
		snowfall: number;
		weatherCode: number;
	};
	hourly: {
		time: string[];
		temperature2m: number[];
		weatherCode: number[];
		rain: number[];
		relativeHumidity2m: number[];
		apparentTemperature: number[];
		precipitationProbability: number[];
		precipitation: number[];
		showers: number[];
		snowfall: number[];
		snowDepth: number[];
		visibility: number[];
		windSpeed10m: number[];
	};
	forecast: {
		date: string;
		high: number;
		low: number;
		weatherCode: number;
	}[];
	today: {
		high: number;
		low: number;
		sunrise: string;
		sunset: string;
	} | null;
}

export const fetchWeather = async (
	lat = 45.3194,
	lon = -93.2024
): Promise<WeatherData> => {
	//TODO - set tzid to auto populate
	//TODO - set lat and lon to auto populate with wifi signin
	const weatherUrl = 'https://api.open-meteo.com/v1/forecast';
	const sunriseUrl = `https://api.sunrise-sunset.org/json?lat=${lat}&lng=${lon}&formatted=0&tzid=America/Chicago`;

	try {
		const weatherResponses = await fetchWeatherApi(weatherUrl, {
			latitude: [lat],
			longitude: [lon],
			current: [
				'wind_speed_10m',
				'wind_direction_10m',
				'temperature_2m',
				'relative_humidity_2m',
				'apparent_temperature',
				'is_day',
				'precipitation',
				'rain',
				'showers',
				'snowfall',
				'weather_code',
			],
			hourly: [
				'temperature_2m',
				'weather_code',
				'rain',
				'relative_humidity_2m',
				'apparent_temperature',
				'precipitation_probability',
				'precipitation',
				'showers',
				'snowfall',
				'snow_depth',
				'visibility',
				'wind_speed_10m',
			],
			daily: [], // Removed sunrise/sunset since we're using the new API
			temperature_unit: 'fahrenheit',
			wind_speed_unit: 'mph',
			precipitation_unit: 'inch',
		});
		const weatherResponse = weatherResponses[0];

		// Fetch sunrise/sunset data
		const sunriseResponse = await axios.get(sunriseUrl);
		const { sunrise, sunset } = sunriseResponse.data.results;
		console.log('Weather API Response:', weatherResponse.current());
		console.log('Sunrise API Response:', sunriseResponse.data.results);
		const current = weatherResponse.current();
		const hourly = weatherResponse.hourly();

		if (!current || !hourly) {
			throw new Error('Invalid response: current or hourly data missing');
		}

		const utcOffsetSeconds = weatherResponse.utcOffsetSeconds();

		const weatherData: WeatherData = {
			current: {
				time: new Date(
					(Number(current.time()) + utcOffsetSeconds) * 1000
				).toISOString(),
				windSpeed10m: current.variables(0)?.value() ?? 0,
				windDirection10m: current.variables(1)?.value() ?? 0,
				temperature2m: current.variables(2)?.value() ?? 0,
				relativeHumidity2m: current.variables(3)?.value() ?? 0,
				apparentTemperature: current.variables(4)?.value() ?? 0,
				isDay: current.variables(5)?.value() ?? 0,
				precipitation: current.variables(6)?.value() ?? 0,
				rain: current.variables(7)?.value() ?? 0,
				showers: current.variables(8)?.value() ?? 0,
				snowfall: current.variables(9)?.value() ?? 0,
				weatherCode: current.variables(10)?.value() ?? 0,
			},
			hourly: {
				time: getHourlyTimes(hourly, utcOffsetSeconds),
				temperature2m: Array.from(hourly.variables(0)?.valuesArray() ?? []),
				weatherCode: Array.from(hourly.variables(1)?.valuesArray() ?? []),
				rain: Array.from(hourly.variables(1)?.valuesArray() ?? []),
				relativeHumidity2m: Array.from(
					hourly.variables(2)?.valuesArray() ?? []
				),
				apparentTemperature: Array.from(
					hourly.variables(3)?.valuesArray() ?? []
				),
				precipitationProbability: Array.from(
					hourly.variables(4)?.valuesArray() ?? []
				),
				precipitation: Array.from(hourly.variables(5)?.valuesArray() ?? []),
				showers: Array.from(hourly.variables(6)?.valuesArray() ?? []),
				snowfall: Array.from(hourly.variables(7)?.valuesArray() ?? []),
				snowDepth: Array.from(hourly.variables(8)?.valuesArray() ?? []),
				visibility: Array.from(hourly.variables(9)?.valuesArray() ?? []),
				windSpeed10m: Array.from(hourly.variables(10)?.valuesArray() ?? []),
			},
			forecast: calculateForecast(
				getHourlyTimes(hourly, utcOffsetSeconds),
				hourly.variables(0)?.valuesArray() ?? new Float32Array(0),
				hourly.variables(1)?.valuesArray() ?? new Float32Array(0)
			),
			today: calculateTodayData(
				getHourlyTimes(hourly, utcOffsetSeconds),
				hourly.variables(0)?.valuesArray() ?? new Float32Array(0),
				{ sunrise, sunset }
			),
		};

		return weatherData;
	} catch (error) {
		console.error('Fetch error:', error);
		throw error;
	}
};

// Helper function to get hourly times as string array
function getHourlyTimes(hourly: any, utcOffsetSeconds: number): string[] {
	const times: string[] = [];
	const startTime = Number(hourly.time());
	const endTime = Number(hourly.timeEnd());
	const interval = hourly.interval();
	for (let i = 0; i < (endTime - startTime) / interval; i++) {
		times.push(
			new Date(
				(startTime + i * interval + utcOffsetSeconds) * 1000
			).toISOString()
		);
	}
	return times;
}

// Helper function to calculate 5-day forecast highs, lows, and weather codes
function calculateForecast(
	times: string[],
	temperatures: Float32Array,
	weatherCodes: Float32Array
): { date: string; high: number; low: number; weatherCode: number }[] {
	const forecast: {
		date: string;
		high: number;
		low: number;
		weatherCode: number;
	}[] = [];
	const today = new Date().toISOString().split('T')[0];
	const sevenDaysLater = new Date();
	sevenDaysLater.setDate(sevenDaysLater.getDate() + 7);

	const tempMap = new Map<
		string,
		{ high: number; low: number; weatherCode: number }
	>();
	times.forEach((time, index) => {
		const date = time.split('T')[0];
		if (date > today && date <= sevenDaysLater.toISOString().split('T')[0]) {
			const temp = temperatures[index];
			const code = weatherCodes[index] || 0;
			if (!tempMap.has(date)) {
				tempMap.set(date, { high: temp, low: temp, weatherCode: code });
			} else {
				const dayData = tempMap.get(date)!;
				dayData.high = Math.max(dayData.high, temp);
				dayData.low = Math.min(dayData.low, temp);
				dayData.weatherCode = code;
			}
		}
	});

	tempMap.forEach((value, date) => {
		forecast.push({
			date,
			high: value.high,
			low: value.low,
			weatherCode: value.weatherCode,
		});
	});

	return forecast.sort((a, b) => a.date.localeCompare(b.date)).slice(0, 7);
}

// Helper function to calculate today's high, low, sunrise, and sunset
function calculateTodayData(
	times: string[],
	temperatures: Float32Array,
	sunData: { sunrise: string; sunset: string }
): { high: number; low: number; sunrise: string; sunset: string } | null {
	const todayStr = new Date().toISOString().split('T')[0];
	let high = -Infinity;
	let low = Infinity;
	let hasData = false;

	times.forEach((time, index) => {
		const date = time.split('T')[0];
		if (date === todayStr) {
			hasData = true;
			const temp = temperatures[index];
			high = Math.max(high, temp);
			low = Math.min(low, temp);
		}
	});

	if (!hasData) {
		console.warn('No hourly data found for today:', todayStr);
		return null;
	}

	const { sunrise, sunset } = sunData;

	return {
		high: high === -Infinity ? 0 : high,
		low: low === Infinity ? 0 : low,
		sunrise,
		sunset,
	};
}
