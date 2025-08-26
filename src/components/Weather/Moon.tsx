// src/components/Weather/Moon.tsx
import React, { useEffect, useState } from 'react';
import classNames from 'classnames';
import styles from './Weather.module.scss';
import { getMoonPhase } from './utils/moonUtils';

interface MoonProps {
	isNight: boolean;
	currentTime: Date;
	sunrise: number; // Unix timestamp in ms
	sunset: number; // Unix timestamp in ms
}

const Moon: React.FC<MoonProps> = ({
	isNight,
	currentTime,
	sunrise,
	sunset,
}) => {
	const [isVisible, setIsVisible] = useState(false);

	useEffect(() => {
		// Trigger visibility based on time relative to sunrise/sunset
		const now = currentTime.getTime();
		if (sunset && sunrise) {
			const isNightTime = now >= sunset || now < sunrise;
			setIsVisible(isNightTime);
		}
	}, [isNight, currentTime, sunrise, sunset]);

	if (!isVisible) {
		// Render sun during the day
		return (
			<div
				className={classNames(styles.sunMoon, styles.day)}
				style={{
					animation: 'moonRise 36000s linear forwards', // 10-hour cycle
					bottom: '-150px', // Start below screen
				}}
			/>
		);
	}

	// Moon phase and animation for night
	const phase = getMoonPhase(currentTime); // 0 (new) to 1 (full)
	const duration = sunrise && sunset ? (sunrise - sunset) / 1000 : 36000; // Default to 10 hours if invalid

	const phaseStyle = {
		'--phase-coverage': `${(1 - phase) * 100}%`, // 100% for new moon, 0% for full
		'--duration': `${duration}s`,
	} as React.CSSProperties;

	return (
		<div
			className={classNames(styles.sunMoon, styles.night)}
			style={{
				...phaseStyle,
				animation: `moonRise ${duration}s linear forwards`,
				bottom: '-150px', // Start below screen
			}}
		>
			<div className={styles.moonShadow} />
		</div>
	);
};

export default Moon;
