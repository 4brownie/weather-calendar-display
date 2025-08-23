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
	const todayData = data.today || { high: 0, low: 0 };
	const IconComponent = getWeatherIcon(data.current.weatherCode);
	const isDay = data.current.isDay;

	return (
		<div
			className={`${styles.weatherContainer} ${
				isDay ? styles.day : styles.night
			}`}
		>
			<div className={styles.currentContainer}>
				<div className={styles.mainWeatherContainer}>
					<span className={styles.weatherHeader}>East Bethel</span>
					<span className={styles.currentTemp}>
						{data.current.temperature2m.toFixed(0)}°F
					</span>
					<div className={styles.tempSummary}>
						<span>{`${todayData.high.toFixed(0)}°F / ${todayData.low.toFixed(
							0
						)}°F`}</span>
						<span>
							Feels Like: {data.current.apparentTemperature.toFixed(0)}°F
						</span>
					</div>
				</div>
				<div className={styles.outsideContainer}>
					{animationClass && (
						<div className={`weather-animation ${animationClass}`} />
					)}
					<IconComponent
						width='100'
						height='100'
						className={styles.weatherIcon}
					/>
					<span>{getWeatherDescription(data.current.weatherCode)}</span>
					<span>{data.current.isDay ? 'Day' : 'Night'}</span>
				</div>
			</div>
			<div className={styles.fiveDayContainer}>
				{data.forecast.map((day, index) => (
					<div key={index} className={styles.dayForecast}>
						<span className={styles.dayDate}>
							{new Date(day.date).toLocaleDateString('en-US', {
								weekday: 'short',
								month: 'numeric',
								day: 'numeric',
							})}
						</span>
						<span className={styles.dayHigh}>
							High: {day.high.toFixed(0)}°F
						</span>
						<span className={styles.dayLow}>Low: {day.low.toFixed(0)}°F</span>
					</div>
				))}
			</div>
		</div>
	);
};

export default Weather;
