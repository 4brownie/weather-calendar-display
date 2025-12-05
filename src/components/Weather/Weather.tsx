import React, { useEffect, useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import styles from './Weather.module.scss';
import classNames from 'classnames';
import FormattedDate from './Time/Time';
import { fetchWeather } from '../../services/weatherService';
import { getCloudInfo } from './Clouds/cloudUtils';
import { useStarAnimation } from './utils/useStarAnimation';
import { getSkyAndTextColor } from './utils/skyColorUtils';

import { HourlyWeather } from './HourlyWeather/HourlyWeather';
import { CurrentTemp } from './CurrentTemp/CurrentTemp';
import { WeeklyWeather } from './WeeklyTemp/WeeklyTemp';

import { SunMoon } from './SunMoon/SunMoon';
import { Clouds } from './Clouds/Clouds';
import { Rain } from './Rain/Rain';
import { Snow } from './Snow/Snow';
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
	const [weatherCode, setWeatherCode] = useState(0);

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
	// Weather test
	const code = 75;

	useEffect(() => {
		setWeatherCode(data?.current.weatherCode ? data?.current.weatherCode : 0);
		// setWeatherCode(code);
	}, [data?.current, code]);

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
		weatherCode,
		sunriseTime,
		sunsetTime
	);

	const {
		show: showClouds,
		opacity: cloudOpacity,
		count: cloudCount,
	} = getCloudInfo(weatherCode);

	return (
		<div
			id='weather-container'
			className={classNames(styles.weatherContainer, {
				[styles.day]: isDay,
				[styles.night]: !isDay,
			})}
			style={{ background: skyColor, color: textColor }}
		>
			{/* Sun / Moon */}
			<SunMoon
				currentTime={new Date(data.current.time)}
				sunrise={sunriseTime}
				sunset={sunsetTime}
			/>

			{/* Sky layer (clouds) */}
			<div className={styles.skyLayer}>
				{showClouds && (
					<Clouds
						opacity={cloudOpacity}
						count={cloudCount}
						forestHeight={forestHeight}
					/>
				)}
			</div>

			<Rain weatherCode={weatherCode} />
			<Snow weatherCode={weatherCode} />

			<div className={styles.infoContainer}>
				<div className={styles.topRow}>
					{/* Time and Current Temp Information */}
					<div>
						<FormattedDate isoString={data.current.time} />
					</div>
					<div>
						<CurrentTemp
							currentTemp={data.current.temperature2m}
							feelsLike={data.current.apparentTemperature}
							high={data.today?.high ?? 0}
							low={data.today?.low ?? 0}
						/>
					</div>
				</div>

				{/* Hourly Weather Information */}
				<HourlyWeather
					hourly={data.hourly.time.map((time, index) => ({
						time: time,
						temp: data.hourly.temperature2m[index],
						weatherCode: data.hourly.weatherCode[index],
					}))}
				/>

				{/* Weekly Weather Information */}
				<WeeklyWeather forecast={data.forecast} />
			</div>

			{/* Forest Information */}
			<div className={styles.forest} ref={forestRef}>
				<img src={forestImg} alt='forest' />
			</div>
		</div>
	);
};

export default Weather;
