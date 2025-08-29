const CLOUDY_CODES = [
	1, 2, 3, 45, 48, 51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 71, 73, 75, 77, 80,
	81, 82, 85, 86,
];

export const getCloudInfo = (weatherCode: number) => {
	const isCloudy = CLOUDY_CODES.includes(weatherCode);
	const opacity =
		weatherCode === 1 || weatherCode === 2 ? 0.7 : weatherCode === 3 ? 0.9 : 1;
	return { show: isCloudy, opacity };
};
