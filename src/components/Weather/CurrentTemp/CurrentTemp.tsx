import React from 'react';
import styles from './CurrentTemp.module.scss';

export interface CurrentTempProps {
	currentTemp: number;
	feelsLike: number;
	high: number;
	low: number;
}

export const CurrentTemp: React.FC<CurrentTempProps> = ({
	currentTemp,
	feelsLike,
	high,
	low,
}) => {
	return (
		<div className={styles.currentTempContainer}>
			<span className={styles.currentTemp}>{currentTemp.toFixed(0)}°F</span>
			<div className={styles.tempSummary}>
				<span>{`${high.toFixed(0)}°F / ${low.toFixed(0)}°F`}</span>
				<span>Feels Like: {feelsLike.toFixed(0)}°F</span>
			</div>
		</div>
	);
};
