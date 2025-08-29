type TimeColor = { startHour: number; endHour: number; color: string };

export const buildTimeColorMap = (
	sunrise: string,
	sunset: string
): TimeColor[] => {
	const sunriseHour = new Date(sunrise).getHours();
	const sunsetHour = new Date(sunset).getHours();

	return [
		{ startHour: sunriseHour - 2, endHour: sunriseHour, color: '#ffef7a' }, // Sunrise
		{ startHour: sunriseHour, endHour: 12, color: '#b5d6e0' }, // Morning
		{ startHour: 12, endHour: sunsetHour - 2, color: '#65a7de' }, // Afternoon
		{ startHour: sunsetHour - 2, endHour: sunsetHour, color: '#ff6b3e' }, // Sunset
		{ startHour: sunsetHour, endHour: 22, color: '#27214e' }, // Evening
		{ startHour: 22, endHour: 1, color: '#070058' }, // Night
		{ startHour: 1, endHour: 3, color: '#1c0098' }, // Midnight
		{ startHour: 3, endHour: sunriseHour - 2, color: '#2100f2' }, // Early Morning
	];
};
