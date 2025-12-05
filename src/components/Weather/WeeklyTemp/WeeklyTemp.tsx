import React from 'react';
import { getWeatherIcon } from '../utils/weatherUtils';
import styles from './WeeklyTemp.module.scss';

interface ForecastDay {
	date: string;
	high: number;
	low: number;
	weatherCode: number;
}

export interface WeeklyWeatherProps {
	forecast: ForecastDay[];
}

export const WeeklyWeather: React.FC<WeeklyWeatherProps> = ({ forecast }) => {
	return (
		<div className={styles.weeklyWeatherContainer}>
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
						<span className={styles.dayHigh}>
							High: {day.high.toFixed(0)}°F
						</span>
						<span className={styles.dayLow}>Low: {day.low.toFixed(0)}°F</span>
					</div>
				);
			})}
		</div>
	);
};
