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
	const contrast1 = parseInt(color1.slice(1), 16);
	const contrast2 = parseInt(color2.slice(1), 16);

	const red = Math.round(
		((contrast2 >> 16) & 0xff) * factor +
			((contrast1 >> 16) & 0xff) * (1 - factor)
	);
	const green = Math.round(
		((contrast2 >> 8) & 0xff) * factor +
			((contrast1 >> 8) & 0xff) * (1 - factor)
	);
	const blue = Math.round(
		(contrast2 & 0xff) * factor + (contrast1 & 0xff) * (1 - factor)
	);

	return `#${((1 << 24) + (red << 16) + (green << 8) + blue)
		.toString(16)
		.slice(1)}`;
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
	const nightSky = '#070058';
	const preSunsetColor = '#65a7de'; // daytime color
	const peakSunsetColor = '#ff6b3e'; // sunset peak
	let baseHexColor = '#65a7de'; // default daytime color
	const preSunriseColor = '#27214e'; // dark pre-dawn
	const peakSunriseColor = '#ffef7a'; // bright sunrise peak
	const textHexColor = '#fff';
	let transitionFactor = 0;

	if (!timeString) return { skyColor: '#27214e', textColor: textHexColor };

	const currentTime = new Date(timeString).getTime();
	const thirtyMinutes = 30 * 60 * 1000;

	// Nighttime logic
	const isNight =
		currentTime < sunrise - thirtyMinutes ||
		currentTime > sunset + thirtyMinutes;
	if (isNight) {
		return { skyColor: nightSky, textColor: textHexColor };
	}

	// Determine if in sunrise or sunset transition window
	if (
		currentTime >= sunrise - thirtyMinutes &&
		currentTime <= sunrise + thirtyMinutes
	) {
		// Sunrise window
		transitionFactor =
			(currentTime - (sunrise - thirtyMinutes)) / (thirtyMinutes * 2);

		baseHexColor = interpolateColor(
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

		baseHexColor = interpolateColor(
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
		baseHexColor = weatherMatch?.color || baseHexColor;
	}

	const skyColor = `linear-gradient(to top, ${baseHexColor}, ${darkenColor(
		baseHexColor,
		0.3
	)})`;

	const textColor =
		calculateLuminance(baseHexColor) > 0.5 ? '#333' : textHexColor;

	return { skyColor, textColor };
};
