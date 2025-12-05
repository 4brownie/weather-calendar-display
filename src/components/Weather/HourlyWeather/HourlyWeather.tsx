import React from 'react';
import { getWeatherIcon } from '../utils/weatherUtils';
import styles from './HourlyWeather.module.scss';

interface HourlyWeather {
	time: string;
	temp: number;
	weatherCode: number;
}

export interface HourlyWeatherProps {
	hourly: HourlyWeather[];
}

export const HourlyWeather: React.FC<HourlyWeatherProps> = ({ hourly }) => {
	return (
		<div className={styles.hourlyContainer}>
			<div className={styles.hourlyContainer}>
				{hourly.slice(0, 8).map((hour, index) => {
					const Icon = getWeatherIcon(hour.weatherCode);
					return (
						<div key={index} className={styles.hourlyItem}>
							<span className={styles.hourTime}>
								{new Date(hour.time).toLocaleTimeString('en-US', {
									hour: 'numeric',
								})}
							</span>
							<Icon className={styles.weatherIcon} />
							<span className={styles.hourTemp}>{hour.temp.toFixed(0)}°F</span>
						</div>
					);
				})}
			</div>
		</div>
	);
};
