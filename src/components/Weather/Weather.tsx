// src/components/Weather/Weather.tsx
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchWeather } from '../../services/weatherService';
import {
	getWeatherDescription,
	getWeatherIcon,
	getWeatherAnimation,
} from './utils/weatherUtils';
import './utils/animationStyles.css';
import styles from './Weather.module.scss';

const Weather: React.FC = () => {
	const { data, isLoading, isError, error, isFetching } = useQuery({
		queryKey: ['weather', 'East Bethel', 45.3194, -93.2024],
		queryFn: () => fetchWeather(45.3194, -93.2024),
		refetchInterval: 900_000,
		staleTime: 900_000,
		retry: 2,
		retryDelay: 1000,
	});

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

	const animationClass = getWeatherAnimation(data.current.weatherCode);

	return (
		<div className={styles.weatherContainer}>
			{animationClass && (
				<div className={`weather-animation ${animationClass}`} />
			)}
			<h1>East Bethel, MN</h1>
			<img
				// src={getWeatherIcon(data.current.weatherCode)}
				alt={getWeatherDescription(data.current.weatherCode)}
				className={styles.weatherIcon}
			/>
			<p>{getWeatherDescription(data.current.weatherCode)}</p>
			<p>Current: {data.current.temperature2m.toFixed(1)}°F</p>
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
