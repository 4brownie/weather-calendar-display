import React, { useLayoutEffect, useState } from 'react';
import classNames from 'classnames';
import styles from './SunMoon.module.scss';
import { getMoonPhase, LunarPhase } from '../utils/moonUtils';
const cx = classNames.bind(styles);

// Map LunarPhase to CSS styles for moon phases
const moonPhaseStyles: Partial<Record<LunarPhase, React.CSSProperties>> = {
	[LunarPhase.NEW]: { opacity: 0 },
	[LunarPhase.WAXING_CRESCENT]: {
		boxShadow: 'inset -30px 0 0 rgba(0, 0, 0, 0.9)',
	},
	[LunarPhase.FIRST_QUARTER]: { clipPath: 'circle(50% at 0 50%)' },
	[LunarPhase.WAXING_GIBBOUS]: {
		boxShadow: 'inset -15px 0 0 rgba(0, 0, 0, 0.9)',
	},
	[LunarPhase.FULL]: {},
	[LunarPhase.WANING_GIBBOUS]: {
		boxShadow: 'inset 15px 0 0 rgba(0, 0, 0, 0.9)',
	},
	[LunarPhase.LAST_QUARTER]: { clipPath: 'circle(50% at 100% 50%)' },
	[LunarPhase.WANING_CRESCENT]: {
		boxShadow: 'inset 30px 0 0 rgba(0, 0, 0, 0.9)',
	},
};

interface SunMoonProps {
	currentTime: Date;
	sunrise: number;
	sunset: number;
}

const SunMoon: React.FC<SunMoonProps> = ({ currentTime, sunrise, sunset }) => {
	const [animationDirection, setAnimationDirection] = useState<
		'rising' | 'setting'
	>('rising');
	const dayMilliSeconds = 24 * 60 * 60 * 1000;
	let duration = 36000;
	const totalDaylight = sunset - sunrise;
	const totalNightLight = dayMilliSeconds - totalDaylight;

	const now = currentTime.getTime();
	const isDay = now > sunrise && now < sunset;

	const midnight = new Date(currentTime);
	midnight.setHours(0, 0, 0, 0); // Set to midnight of the same day
	const timeToMidnight = midnight.getTime() - sunset;
	const timeAfterMidnightToSunrise = sunrise - midnight.getTime();

	const timeSinceSunrise = now - sunrise;
	const timeSinceSunset = now - sunset;

	const phase = getMoonPhase(currentTime);
	const moonStyle = moonPhaseStyles[phase] || {};

	let percentDayComplete = 0;
	let percentNightComplete = 0;

	if (isDay) {
		percentDayComplete = timeSinceSunrise / totalDaylight;
	} else {
		// If after sunset but before midnight, calculate percent night based on time to midnight
		if (timeSinceSunset < 0) {
			percentNightComplete =
				(timeToMidnight + timeSinceSunset) / totalNightLight;
		}
		// If after midnight, calculate percent night based on time after midnight
		else if (
			timeSinceSunset >= 0 &&
			timeSinceSunset < timeAfterMidnightToSunrise
		) {
			percentNightComplete = timeSinceSunset / totalNightLight;
		}
		// If after sunrise, reset percent for the new day
		else if (timeSinceSunset >= timeAfterMidnightToSunrise) {
			percentNightComplete = 0;
		}
	}

	useLayoutEffect(() => {
		let progress = 0;

		if (isDay) {
			progress = Math.min(percentDayComplete, 1);
		} else {
			progress = Math.min(percentNightComplete, 1);
		}

		setAnimationDirection(progress <= 0.5 ? 'rising' : 'setting');
	}, [isDay, percentDayComplete, percentNightComplete]);

	if (sunrise && sunset && !isNaN(sunrise) && !isNaN(sunset)) {
		if (isDay) {
			duration = totalDaylight > 0 ? totalDaylight / 1000 : 36000;
		} else {
			duration = totalNightLight > 0 ? totalNightLight / 1000 : 36000;
		}
	}

	const sunMoonStyle = {
		'--duration': `${duration}s`,
	} as React.CSSProperties;

	const moonDivStyle = {
		width: '100%',
		height: '100%',
		backgroundImage: 'url(/moon.png)',
		backgroundSize: '125px 125px',
		backgroundPosition: 'center center',
		borderRadius: '50%',
		...moonStyle,
		backgroundColor: 'white',
		display: 'block',
		outline: '1px solid black',
	} as React.CSSProperties;

	return (
		<div
			className={cx(styles.sunMoon, {
				[styles.day]: isDay,
				[styles.night]: !isDay,
				[styles.rising]: animationDirection === 'rising',
				[styles.setting]: animationDirection === 'setting',
			})}
			style={sunMoonStyle}
		>
			{!isDay ? (
				<div style={moonDivStyle} />
			) : (
				<div className={styles.sunDivStyle} />
			)}
		</div>
	);
};

export default SunMoon;
