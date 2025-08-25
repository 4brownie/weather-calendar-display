// src/components/Weather/utils/weatherDisplayUtils.ts
import { calculateLuminance, darkenColor } from './colorUtils';
import { CLOUDY_CODES, TIME_COLOR_MAP } from './weatherConstants';

export const getCloudInfo = (weatherCode: number) => {
	const isCloudy = CLOUDY_CODES.includes(weatherCode);
	const opacity =
		weatherCode === 1 || weatherCode === 2 ? 0.7 : weatherCode === 3 ? 0.9 : 1;
	return { show: isCloudy, opacity };
};

export const getSkyAndTextColor = (timeString: string | undefined) => {
	if (!timeString) {
		return {
			skyColor: `linear-gradient(to bottom, #27214e, ${darkenColor(
				'#27214e',
				0.8
			)})`,
			textColor: '#fff',
		};
	}

	const date = new Date(timeString);
	const hours = date.getHours();
	const timeEntry = TIME_COLOR_MAP.find(
		({ startHour, endHour }) =>
			(startHour <= endHour && hours >= startHour && hours < endHour) ||
			(startHour > endHour && (hours >= startHour || hours < endHour))
	);

	const baseColor = timeEntry?.color || '#27214e';
	const skyColor = `linear-gradient(to bottom, ${baseColor}, ${darkenColor(
		baseColor,
		0.8
	)})`;
	const textColor = calculateLuminance(baseColor) > 0.5 ? '#333' : '#fff';

	return { skyColor, textColor };
};
