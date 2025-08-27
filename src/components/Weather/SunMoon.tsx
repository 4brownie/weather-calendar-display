// src/components/Weather/SunMoon.tsx
import React, { useLayoutEffect, useState } from 'react';
import classNames from 'classnames';
import styles from './Weather.module.scss';
import { getMoonPhase, LunarPhase } from './utils/moonUtils';

// Map LunarPhase to CSS styles for moon phases
const moonPhaseStyles: Partial<Record<LunarPhase, React.CSSProperties>> = {
	[LunarPhase.NEW]: { opacity: 0 }, // Invisible
	[LunarPhase.WAXING_CRESCENT]: {
		boxShadow: 'inset -30px 0 0 rgba(0, 0, 0, 0.9)',
	},
	[LunarPhase.FIRST_QUARTER]: { clipPath: 'circle(50% at 0 50%)' },
	[LunarPhase.WAXING_GIBBOUS]: {
		boxShadow: 'inset -15px 0 0 rgba(0, 0, 0, 0.9)',
	},
	[LunarPhase.FULL]: {}, // Full image, no shadow
	[LunarPhase.WANING_GIBBOUS]: {
		boxShadow: 'inset 15px 0 0 rgba(0, 0, 0, 0.9)',
	},
	[LunarPhase.LAST_QUARTER]: { clipPath: 'circle(50% at 100% 50%)' },
	[LunarPhase.WANING_CRESCENT]: {
		boxShadow: 'inset 30px 0 0 rgba(0, 0, 0, 0.9)',
	},
};

interface SunMoonProps {
	isNight: boolean;
	currentTime: Date;
	sunrise: number; // Unix timestamp in ms
	sunset: number; // Unix timestamp in ms
}

const SunMoon: React.FC<SunMoonProps> = ({
	isNight,
	currentTime,
	sunrise,
	sunset,
}) => {
	const [isDayTime, setIsDayTime] = useState(false);
	const [initialTop, setInitialTop] = useState(300); // Default to 300px

	useLayoutEffect(() => {
		// Set initial top before render
		const now = currentTime.getTime();
		if (sunrise && sunset) {
			const isDay = now >= sunrise && now < sunset;
			setIsDayTime(isDay);

			let adjustedSunrise = sunrise;
			if (sunrise < sunset) {
				adjustedSunrise += 24 * 60 * 60 * 1000; // Next sunrise
			}

			let progress = 0;
			if (isDay) {
				const timeSinceSunrise = now - sunrise;
				progress = Math.min(
					Math.max(timeSinceSunrise / (sunset - sunrise), 0),
					1
				);
			} else if (isNight) {
				const timeSinceSunset = now - sunset;
				if (timeSinceSunset >= 0) {
					progress = Math.min(
						Math.max(timeSinceSunset / (adjustedSunrise - sunset), 0),
						1
					);
				}
			}

			let offset = 0;
			if (progress <= 0.5) {
				offset = -290 * (progress / 0.5); // Rise to top: 10px
			} else {
				offset = -290 * ((1 - progress) / 0.5); // Fall back to top: 300px
			}
			setInitialTop(300 + offset); // Calculate initial top position
		}
	}, [currentTime, sunrise, sunset, isNight]);

	let duration = 36000;
	let animationDelay = 0;
	let adjustedSunrise = sunrise;

	if (sunrise && sunset) {
		if (sunrise < sunset) {
			adjustedSunrise += 24 * 60 * 60 * 1000;
		}

		if (isDayTime) {
			duration = (sunset - sunrise) / 1000;
			const timeSinceSunrise = currentTime.getTime() - sunrise;
			const progress = Math.min(
				Math.max(timeSinceSunrise / (sunset - sunrise), 0),
				1
			);
			animationDelay = -progress * duration;
		} else if (isNight) {
			duration = (adjustedSunrise - sunset) / 1000;
			const timeSinceSunset = currentTime.getTime() - sunset;
			if (timeSinceSunset >= 0) {
				const progress = Math.min(
					Math.max(timeSinceSunset / (adjustedSunrise - sunset), 0),
					1
				);
				animationDelay = -progress * duration;
			}
		}
	}

	const phase = getMoonPhase(currentTime); // Returns LunarPhase enum
	const moonStyle = moonPhaseStyles[phase] || {}; // Default to full moon

	const sunMoonStyle = {
		'--duration': `${duration}s`,
		'--animation-delay': `${animationDelay}s`,
		'--initial-top': `${initialTop}px`, // Pass initial top as CSS variable
		animationDelay: '0.1s', // Ensure animation delay applies
	} as React.CSSProperties;

	const moonDivStyle = {
		width: '100%',
		height: '100%',
		backgroundImage: 'url(/moon.png)',
		backgroundSize: '100% 100%', // Stretch to fill
		backgroundPosition: 'center center',
		borderRadius: '50%',
		...moonStyle, // Apply phase-specific styles
		backgroundColor: 'white', // Fallback background
		display: 'block', // Ensure visibility
		outline: '1px solid red', // Debug border to check position
	} as React.CSSProperties;

	if (!isDayTime && !isNight) {
		return null;
	}

	return (
		<div
			className={classNames(styles.sunMoon, {
				[styles.day]: isDayTime,
				[styles.night]: isNight,
			})}
			style={sunMoonStyle}
		>
			{isNight && <div style={moonDivStyle} />}
		</div>
	);
};

export default SunMoon;
