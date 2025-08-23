// src/components/Weather/Weather.tsx
import React, { useEffect } from 'react';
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

	// Log errors
	useEffect(() => {
		if (isError && error) {
			console.error('Weather query error:', error);
		}
	}, [isError, error]);

	// Generate stars dynamically (only for night)
	useEffect(() => {
		if (!data?.current || data.current.isDay) return; // Skip if no data or daytime

		const count = 100; // Reduced from 500 for performance
		const scene = document.querySelector(`.${styles.weatherContainer}`);
		if (!scene) return;

		for (let i = 0; i < count; i++) {
			const star = document.createElement('div');
			star.className = styles.star;
			const x = Math.floor(Math.random() * window.innerWidth);
			const y = Math.floor(Math.random() * window.innerHeight);
			const duration = Math.random() * 10;
			const size = Math.random() * 2;

			star.style.left = `${x}px`;
			star.style.top = `${y}px`;
			star.style.width = `${1 + size}px`;
			star.style.height = `${1 + size}px`;
			star.style.animationDuration = `${5 + duration}s`;
			star.style.animationDelay = `${duration}s`;

			scene.appendChild(star);
		}

		// Cleanup stars on unmount or when switching to day
		return () => {
			const stars = scene.querySelectorAll(`.${styles.star}`);
			stars.forEach((star) => star.remove());
		};
	}, [data]);

	// Determine if clouds should be visible based on weather code
	const showClouds = (weatherCode: number) => {
		const cloudyCodes = [
			1, 2, 3, 45, 48, 51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 71, 73, 75, 77,
			80, 81, 82, 85, 86,
		];
		return cloudyCodes.includes(weatherCode);
	};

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
			id='weather-container'
			className={`${styles.weatherContainer} ${
				isDay ? styles.day : styles.night
			}`}
		>
			{/* Background Elements */}
			<div className={styles.forest} />
			<div
				className={`${styles.sunMoon} ${isDay ? styles.day : styles.night}`}
			/>
			{showClouds(data.current.weatherCode) && (
				<>
					<div className={`${styles.cloud} ${styles.cloud1}`} />
					<div className={`${styles.cloud} ${styles.cloud2}`} />
					<div className={`${styles.cloud} ${styles.cloud3}`} />
					<div className={`${styles.cloud} ${styles.cloud4}`} />
					<div className={`${styles.cloud} ${styles.cloud5}`} />
					<div className={`${styles.cloud} ${styles.cloud6}`} />
				</>
			)}

			{/* Weather Information */}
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
					<span>{isDay ? 'Day' : 'Night'}</span>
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
