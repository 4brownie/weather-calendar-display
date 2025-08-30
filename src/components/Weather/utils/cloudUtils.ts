const FEW_CLOUD_CODES = [1, 51, 56, 61, 66, 71, 77, 80, 85];
const MODERATE_CLOUD_CODES = [2, 53, 63, 73, 81];
const HEAVY_CLOUD_CODES = [3, 55, 57, 65, 67, 75, 82, 86, 95, 96, 99];

export type CloudDensity = 'few' | 'moderate' | 'heavy' | 'none';

export const getCloudInfo = (weatherCode: number) => {
	let density: CloudDensity = 'none';

	if (FEW_CLOUD_CODES.includes(weatherCode)) {
		density = 'few';
	} else if (MODERATE_CLOUD_CODES.includes(weatherCode)) {
		density = 'moderate';
	} else if (HEAVY_CLOUD_CODES.includes(weatherCode)) {
		density = 'heavy';
	}

	// Map density → number of clouds and opacity
	const densityMap: Record<CloudDensity, { count: number; opacity: number }> = {
		none: { count: 0, opacity: 0 },
		few: { count: 6, opacity: 0.6 },
		moderate: { count: 12, opacity: 0.75 },
		heavy: { count: 18, opacity: 0.9 },
	};

	const { count, opacity } = densityMap[density];
	return { show: density !== 'none', count, opacity };
};
