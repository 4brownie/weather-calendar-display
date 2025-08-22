// src/components/Weather/Weather.tsx
import React from 'react';
import styles from './Weather.module.scss';

const Weather: React.FC = () => {
	return (
		<div className={styles.weatherContainer}>
			<h1>Weather Display</h1>
			<p>Placeholder for weather data</p>
		</div>
	);
};

export default Weather;
