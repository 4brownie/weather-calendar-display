// src/components/CurrentWeather/CurrentWeather.tsx
import React from 'react';
import { getWeatherIcon } from '../utils/weatherUtils';
import styles from './CurrentWeather.module.scss';

interface ForecastDay {
	date: string;
	high: number;
	low: number;
	weatherCode: number;
}

interface HourlyWeather {
	time: string;
	temp: number;
	weatherCode: number;
}

export interface CurrentWeatherProps {
	currentTemp: number;
	feelsLike: number;
	high: number;
	low: number;
	forecast: ForecastDay[];
	hourly: HourlyWeather[];
}

const CurrentWeather: React.FC<CurrentWeatherProps> = ({
	currentTemp,
	feelsLike,
	high,
	low,
	forecast,
	hourly,
}) => {
	return (
		<div className={styles.currentContainer}>
			{/* === Top Row: Current Weather + Hourly Strip === */}
			<div className={styles.topRow}>
				<div className={styles.mainWeatherContainer}>
					<span className={styles.currentTemp}>{currentTemp.toFixed(0)}°F</span>
					<div className={styles.tempSummary}>
						<span>{`${high.toFixed(0)}°F / ${low.toFixed(0)}°F`}</span>
						<span>Feels Like: {feelsLike.toFixed(0)}°F</span>
					</div>
				</div>

				<div className={styles.hourlyContainer}>
					{hourly.slice(0, 8).map((hour, idx) => {
						const Icon = getWeatherIcon(hour.weatherCode); // 👈 declare inside map
						return (
							<div key={idx} className={styles.hourlyItem}>
								<span className={styles.hourTime}>
									{new Date(hour.time).toLocaleTimeString('en-US', {
										hour: 'numeric',
									})}
								</span>
								<Icon className={styles.weatherIcon} /> {/* 👈 render icon */}
								<span className={styles.hourTemp}>
									{hour.temp.toFixed(0)}°F
								</span>
							</div>
						);
					})}
				</div>
			</div>

			{/* === Bottom Row: 7-Day Forecast === */}
			<div className={styles.sevenDayContainer}>
				{forecast.map((day, index) => {
					const DayIcon = getWeatherIcon(day.weatherCode);
					return (
						<div key={index} className={styles.dayForecast}>
							<span className={styles.dayDate}>
								{new Date(day.date).toLocaleDateString('en-US', {
									weekday: 'short',
								})}
							</span>
							<DayIcon className={styles.weatherIconSmall} />
							{/* 👈 render icon */}
							<span className={styles.dayHigh}>
								High: {day.high.toFixed(0)}°F
							</span>
							<span className={styles.dayLow}>Low: {day.low.toFixed(0)}°F</span>
						</div>
					);
				})}
			</div>
		</div>
	);
};

export default CurrentWeather;
