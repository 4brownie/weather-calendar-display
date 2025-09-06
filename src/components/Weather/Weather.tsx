// src/components/Weather/Weather.tsx
import React, { useEffect, useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchWeather } from '../../services/weatherService';
import { getCloudInfo } from './Clouds/cloudUtils';
import { useStarAnimation } from './utils/useStarAnimation';
import './utils/animationStyles.css';
import styles from './Weather.module.scss';
import { getSkyAndTextColor } from './utils/skyColorUtils';
import classNames from 'classnames';
import SunMoon from './SunMoon/SunMoon';
import Clouds from './Clouds/Clouds';
import Rain from './Rain/Rain';
import Snow from './Snow/Snow';
import FormattedDate from './Time/Time';
import forestImg from '../../assets/images/forest.png';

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

	const forestRef = useRef<HTMLDivElement>(null);
	const [forestHeight, setForestHeight] = useState(0);

	useEffect(() => {
		if (forestRef.current) {
			setForestHeight(forestRef.current.offsetHeight);
		}
	}, []);

	// Function to update forest height
	const updateForestHeight = () => {
		if (forestRef.current) {
			setForestHeight(forestRef.current.offsetHeight);
		}
	};

	useEffect(() => {
		// Initial measurement
		updateForestHeight();

		// Update on resize
		window.addEventListener('resize', updateForestHeight);

		// Cleanup listener
		return () => {
			window.removeEventListener('resize', updateForestHeight);
		};
	}, []);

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
	const sunriseTime =
		todayData.sunrise && !isNaN(new Date(todayData.sunrise).getTime())
			? new Date(todayData.sunrise).getTime()
			: new Date('2025-08-27T06:00:00Z').getTime(); // Fallback
	const sunsetTime =
		todayData.sunset && !isNaN(new Date(todayData.sunset).getTime())
			? new Date(todayData.sunset).getTime()
			: new Date('2025-08-27T19:00:00Z').getTime(); // Fallback
	const { skyColor, textColor } = getSkyAndTextColor(
		data.current.time,
		data.current.weatherCode,
		sunriseTime,
		sunsetTime
	);

	const {
		show: showClouds,
		opacity: cloudOpacity,
		count: cloudCount,
	} = getCloudInfo(data.current.weatherCode);
	// testing cloud coverage
	// } = getCloudInfo(53);
	console.log('weather code: ', data.current.weatherCode);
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
			{/* Sky layer (clouds) */}
			<div className={styles.forest} ref={forestRef}>
				<img src={forestImg} alt='forest' />
			</div>
			<div className={styles.skyLayer}>
				{showClouds && (
					<Clouds
						opacity={cloudOpacity}
						count={cloudCount}
						forestHeight={forestHeight}
					/>
				)}
			</div>
			<SunMoon
				currentTime={new Date(data.current.time)}
				sunrise={sunriseTime}
				sunset={sunsetTime}
			/>
			<Rain weatherCode={data.current.weatherCode} />
			<Snow weatherCode={data.current.weatherCode} />

			{/* testing rain */}
			{/* <Rain weatherCode={99} /> */}
			{/* <Snow weatherCode={75} /> */}

			{/* Weather Information */}
			<div className={styles.infoContainer}>
				<div className={styles.timeContainer}>
					{<FormattedDate isoString={data.current.time} />}
				</div>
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
								<span className={styles.dayLow}>
									Low: {day.low.toFixed(0)}°F
								</span>
							</div>
						))}
					</div>
				</div>
			</div>
		</div>
	);
};

export default Weather;
