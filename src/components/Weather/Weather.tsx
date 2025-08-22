// src/components/Weather/Weather.tsx
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchWeather } from '../../services/weatherService';
import styles from './Weather.module.scss';

const getWeatherDescription = (code: number): string => {
	const weatherCodes: { [key: number]: string } = {
		0: 'Clear sky',
		1: 'Mainly clear',
		2: 'Partly cloudy',
		3: 'Overcast',
		45: 'Fog',
		51: 'Light drizzle',
		61: 'Light rain',
		71: 'Light snow',
	};
	return weatherCodes[code] || 'Unknown';
};

const Weather: React.FC = () => {
	const { data, isLoading, isError, error, isFetching } = useQuery({
		queryKey: ['weather', 'East Bethel', 45.3194, -93.2024],
		queryFn: () => fetchWeather(45.3194, -93.2024),
		refetchInterval: 900_000,
		staleTime: 900_000,
		retry: 2,
		retryDelay: 1000,
	});

	// Manual error logging since onError is not a top-level option in v5
	React.useEffect(() => {
		if (isError && error) {
			console.error('Weather query error:', error);
		}
	}, [isError, error]);

	if (isLoading) {
		return (
			<div className={styles.weatherContainer}>
				<p>Loading weather... {isFetching ? '(Fetching)' : '(Not Fetching)'}</p>
			</div>
		);
	}

	if (isError) {
		return (
			<div className={styles.weatherContainer}>
				<p>Error: {(error as Error).message}</p>
			</div>
		);
	}

	if (!data || !data.current) {
		return (
			<div className={styles.weatherContainer}>
				<p>No weather data available</p>
			</div>
		);
	}

	return (
		<div className={styles.weatherContainer}>
			<h1>East Bethel, MN</h1>
			<p>{getWeatherDescription(data.current.weatherCode)}</p>
			<p>Temperature: {data.current.temperature2m.toFixed(1)}°F</p>
			<p>Feels Like: {data.current.apparentTemperature.toFixed(1)}°F</p>
			<p>Humidity: {data.current.relativeHumidity2m}%</p>
			<p>Wind Speed: {data.current.windSpeed10m.toFixed(1)} mph</p>
			<p>Precipitation: {data.current.precipitation.toFixed(2)} inches</p>
			<p>{data.current.isDay ? 'Day' : 'Night'}</p>
			<h2>5-Day Forecast</h2>
			{data.forecast.map((day, index) => (
				<p key={index}>
					{new Date(day.date).toLocaleDateString('en-US', {
						weekday: 'short',
						month: 'numeric',
						day: 'numeric',
					})}
					: High {day.high.toFixed(1)}°F, Low {day.low.toFixed(1)}°F
				</p>
			))}
		</div>
	);
};

export default Weather;
