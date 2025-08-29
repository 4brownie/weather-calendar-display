// src/components/Weather/Weather.tsx
import React, { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchWeather } from '../../services/weatherService';
import { getCloudInfo, getSkyAndTextColor } from './utils/weatherDisplayUtils';
import { useStarAnimation } from './utils/useStarAnimation';
import './utils/animationStyles.css';
import styles from './Weather.module.scss';
import classNames from 'classnames';
import SunMoon from './SunMoon';

const Weather: React.FC = () => {
	const { data, isLoading, isError, error, isFetching } = useQuery({
		queryKey: ['weather', 'East Bethel', 45.3194, -93.2024],
		queryFn: () => fetchWeather(45.3194, -93.2024),
		refetchInterval: 900_000,
		staleTime: 900_000,
		retry: 2,
		retryDelay: 1000,
	});

	useStarAnimation(data?.current?.isDay, data);

	useEffect(() => {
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

	const todayData = data.today || { high: 0, low: 0, sunrise: '', sunset: '' };
	const isDay = data.current.isDay;
	const { skyColor, textColor } = getSkyAndTextColor(data.current.time);
	const { show: showClouds, opacity: cloudOpacity } = getCloudInfo(
		data.current.weatherCode
	);

	const sunriseTime =
		todayData.sunrise && !isNaN(new Date(todayData.sunrise).getTime())
			? new Date(todayData.sunrise).getTime()
			: new Date('2025-08-27T06:00:00Z').getTime(); // Fallback
	const sunsetTime =
		todayData.sunset && !isNaN(new Date(todayData.sunset).getTime())
			? new Date(todayData.sunset).getTime()
			: new Date('2025-08-27T19:00:00Z').getTime(); // Fallback
	return (
		<div
			id='weather-container'
			className={classNames(styles.weatherContainer, {
				[styles.day]: isDay,
				[styles.night]: !isDay,
			})}
			style={{ background: skyColor, color: textColor }}
		>
			{/* Background Elements */}
			<div className={styles.forest} />
			<SunMoon
				currentTime={new Date(data.current.time)}
				sunrise={sunriseTime}
				sunset={sunsetTime}
			/>
			{showClouds && (
				<>
					<div
						className={classNames(styles.cloud, styles.cloud1)}
						style={{ opacity: cloudOpacity }}
					/>
					<div
						className={classNames(styles.cloud, styles.cloud2)}
						style={{ opacity: cloudOpacity }}
					/>
					<div
						className={classNames(styles.cloud, styles.cloud3)}
						style={{ opacity: cloudOpacity }}
					/>
					<div
						className={classNames(styles.cloud, styles.cloud4)}
						style={{ opacity: cloudOpacity }}
					/>
					<div
						className={classNames(styles.cloud, styles.cloud5)}
						style={{ opacity: cloudOpacity }}
					/>
					<div
						className={classNames(styles.cloud, styles.cloud6)}
						style={{ opacity: cloudOpacity }}
					/>
				</>
			)}

			{/* Weather Information */}
			<div className={styles.currentContainer}>
				<div className={styles.mainWeatherContainer}>
					<span className={styles.weatherHeader}></span>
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
		</div>
	);
};

export default Weather;
