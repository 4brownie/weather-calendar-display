// src/components/Weather/utils/weatherConstants.ts
export const CLOUDY_CODES = [
	1, 2, 3, 45, 48, 51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 71, 73, 75, 77, 80,
	81, 82, 85, 86,
];

export const TIME_COLOR_MAP: {
	startHour: number;
	endHour: number;
	color: string;
}[] = [
	{ startHour: 5, endHour: 7, color: '#ffef7a' }, // Sunrise
	{ startHour: 7, endHour: 12, color: '#b5d6e0' }, // Morning
	{ startHour: 12, endHour: 16, color: '#65a7de' }, // Afternoon
	{ startHour: 16, endHour: 19, color: '#ff6b3e' }, // Sunset
	{ startHour: 19, endHour: 22, color: '#27214e' }, // Evening
	{ startHour: 22, endHour: 1, color: '#070058' }, // Night
	{ startHour: 1, endHour: 3, color: '#1c0098' }, // Midnight
	{ startHour: 3, endHour: 4, color: '#2100f2' }, // Early Morning
	{ startHour: 4, endHour: 5, color: '#350089' }, // Pre-Dawn
];
