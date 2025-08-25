import React, { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchWeather } from '../../services/weatherService';
import './utils/animationStyles.css';
import styles from './Weather.module.scss';
import forest from '../../assets/images/forest.png';
import cloud1 from '../../assets/images/cloud1.png';
import cloud2 from '../../assets/images/cloud2.png';
import cloud3 from '../../assets/images/cloud3.png';

// W3C luminance formula for contrast
const calculateLuminance = (hex: string) => {
	const rgb = parseInt(hex.replace('#', ''), 16);
	const r = (rgb >> 16) & 0xff;
	const g = (rgb >> 8) & 0xff;
	const b = rgb & 0xff;
	// Convert to linear values
	const lr =
		r / 255 <= 0.03928
			? r / 255 / 12.92
			: Math.pow((r / 255 + 0.055) / 1.055, 2.4);
	const lg =
		g / 255 <= 0.03928
			? g / 255 / 12.92
			: Math.pow((g / 255 + 0.055) / 1.055, 2.4);
	const lb =
		b / 255 <= 0.03928
			? b / 255 / 12.92
			: Math.pow((b / 255 + 0.055) / 1.055, 2.4);
	return 0.2126 * lr + 0.7152 * lg + 0.0722 * lb;
};

// Darken color for gradient
const darkenColor = (hex: string, factor: number) => {
	const rgb = parseInt(hex.replace('#', ''), 16);
	const r = Math.max(0, Math.floor(((rgb >> 16) & 0xff) * factor));
	const g = Math.max(0, Math.floor(((rgb >> 8) & 0xff) * factor));
	const b = Math.max(0, Math.floor((rgb & 0xff) * factor));
	return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`;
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

	// Log errors
	useEffect(() => {
		if (isError && error) {
			console.error('Weather query error:', error);
		}
	}, [isError, error]);

	// Generate stars dynamically (only for night)
	useEffect(() => {
		if (!data?.current || data.current.isDay) return;

		const count = 100;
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

		return () => {
			const stars = scene.querySelectorAll(`.${styles.star}`);
			stars.forEach((star) => star.remove());
		};
	}, [data]);

	// Determine if clouds should be visible and their opacity
	const getCloudInfo = (weatherCode: number) => {
		const cloudyCodes = [
			1, 2, 3, 45, 48, 51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 71, 73, 75, 77,
			80, 81, 82, 85, 86,
		];
		const isCloudy = cloudyCodes.includes(weatherCode);
		// Lighter opacity for partly cloudy, heavier for overcast/rain/snow
		const opacity =
			weatherCode === 1 || weatherCode === 2
				? 0.7
				: weatherCode === 3
				? 0.9
				: 1;
		return { show: isCloudy, opacity };
	};

	// Determine sky color and text color based on time of day
	const getSkyAndTextColor = (timeString: string | undefined) => {
		if (!timeString) {
			return {
				skyColor: `linear-gradient(to bottom, #27214e, ${darkenColor(
					'#27214e',
					0.8
				)})`,
				textColor: '#fff',
			};
		}

		const date = new Date(timeString);
		const hours = date.getHours();
		let baseColor: string;

		if (hours >= 5 && hours < 7) {
			// Sunrise
			baseColor = '#ffef7a';
		} else if (hours >= 7 && hours < 12) {
			// Morning
			baseColor = '#b5d6e0';
		} else if (hours >= 12 && hours < 16) {
			// Afternoon
			baseColor = '#b5d6e0';
		} else if (hours >= 16 && hours < 19) {
			// Sunset
			baseColor = '#ff6b3e';
		} else if (hours >= 19 && hours < 22) {
			// Evening
			baseColor = '#2100f2';
		} else if (hours >= 22 || hours < 1) {
			// Night
			baseColor = '#070058';
		} else if (hours >= 1 && hours < 3) {
			// Midnight
			baseColor = '#1c0098';
		} else if (hours >= 3 && hours < 4) {
			// Early Morning
			baseColor = '#2100f2';
		} else {
			// Pre-Dawn (4:00 AM - 5:00 AM)
			baseColor = '#350089';
		}

		const skyColor = `linear-gradient(to bottom, ${baseColor}, ${darkenColor(
			baseColor,
			0.8
		)})`;
		const textColor = calculateLuminance(baseColor) > 0.5 ? '#333' : '#fff';

		return { skyColor, textColor };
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

	const todayData = data.today || { high: 0, low: 0 };
	const isDay = data.current.isDay;
	const { skyColor, textColor } = getSkyAndTextColor(data.current.time);
	const { show: showClouds, opacity: cloudOpacity } = getCloudInfo(
		data.current.weatherCode
	);

	return (
		<div
			id='weather-container'
			className={`${styles.weatherContainer} ${
				isDay ? styles.day : styles.night
			}`}
			style={
				{
					'--sky-color': skyColor,
					'--text-color': textColor,
					'--cloud-opacity': cloudOpacity,
					'--forest-img': `url(${forest})`,
					'--cloud1-img': `url(${cloud1})`,
					'--cloud2-img': `url(${cloud2})`,
					'--cloud3-img': `url(${cloud3})`,
				} as React.CSSProperties
			}
		>
			{/* Background Elements */}
			<div className={styles.forest} />
			<div
				className={`${styles.sunMoon} ${isDay ? styles.day : styles.night}`}
			/>
			{showClouds && (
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
				<div className={styles.outsideContainer}></div>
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
