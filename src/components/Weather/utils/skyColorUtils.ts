// src/components/Weather/utils/skyColorUtils.ts

import { calculateLuminance, darkenColor } from './colorUtils';
import { WEATHER_COLOR_MAP } from './weatherConditions';

/**
 * Interpolates between two colors based on a factor (0 to 1)
 */
function interpolateColor(
	color1: string,
	color2: string,
	factor: number
): string {
	const c1 = parseInt(color1.slice(1), 16);
	const c2 = parseInt(color2.slice(1), 16);

	const r = Math.round(
		((c2 >> 16) & 0xff) * factor + ((c1 >> 16) & 0xff) * (1 - factor)
	);
	const g = Math.round(
		((c2 >> 8) & 0xff) * factor + ((c1 >> 8) & 0xff) * (1 - factor)
	);
	const b = Math.round((c2 & 0xff) * factor + (c1 & 0xff) * (1 - factor));

	return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

/**
 * Returns the sky gradient and text color
 * @param timeString current ISO time
 * @param weatherCode weather code
 * @param sunrise sunrise in ms
 * @param sunset sunset in ms
 */
export const getSkyAndTextColor = (
	timeString: string | undefined,
	weatherCode: number,
	sunrise: number,
	sunset: number
) => {
	if (!timeString) return { skyColor: '#27214e', textColor: '#fff' };

	const currentTime = new Date(timeString).getTime();
	const thirtyMinutes = 30 * 60 * 1000;

	// Nighttime logic
	const isNight =
		currentTime < sunrise - thirtyMinutes ||
		currentTime > sunset + thirtyMinutes;
	if (isNight) {
		const nightSky = '#070058';
		return { skyColor: nightSky, textColor: '#fff' };
	}

	// Determine if in sunrise or sunset transition window
	let baseColor = '#87ceeb'; // default daytime color
	let transitionFactor = 0;

	if (
		currentTime >= sunrise - thirtyMinutes &&
		currentTime <= sunrise + thirtyMinutes
	) {
		// Sunrise window
		transitionFactor =
			(currentTime - (sunrise - thirtyMinutes)) / (thirtyMinutes * 2);
		const preSunriseColor = '#27214e'; // dark pre-dawn
		const peakSunriseColor = '#ffef7a'; // bright sunrise peak
		baseColor = interpolateColor(
			preSunriseColor,
			peakSunriseColor,
			transitionFactor
		);
	} else if (
		currentTime >= sunset - thirtyMinutes &&
		currentTime <= sunset + thirtyMinutes
	) {
		// Sunset window
		transitionFactor =
			(currentTime - (sunset - thirtyMinutes)) / (thirtyMinutes * 2);
		const preSunsetColor = '#65a7de'; // daytime color
		const peakSunsetColor = '#ff6b3e'; // sunset peak
		baseColor = interpolateColor(
			preSunsetColor,
			peakSunsetColor,
			transitionFactor
		);
	} else if (
		currentTime > sunrise + thirtyMinutes &&
		currentTime < sunset - thirtyMinutes
	) {
		// Normal daytime
		const weatherMatch = WEATHER_COLOR_MAP.find(({ codes }) =>
			codes.includes(weatherCode)
		);
		baseColor = weatherMatch?.color || '#65a7de';
	}

	const skyColor = `linear-gradient(to bottom, ${baseColor}, ${darkenColor(
		baseColor,
		0.8
	)})`;
	const textColor = calculateLuminance(baseColor) > 0.5 ? '#333' : '#fff';

	return { skyColor, textColor };
};
