import styles from './Rain.module.scss';

interface RainProps {
	weatherCode: number;
}

export const Rain: React.FC<RainProps> = ({ weatherCode }) => {
	let rainClass = '';

	// Light, Medium, Heavy mapping
	if ([51, 56, 61, 71, 80, 95].includes(weatherCode)) rainClass = styles.light;
	else if ([53, 63, 81, 96].includes(weatherCode)) rainClass = styles.medium;
	else if ([55, 57, 65, 67, 82, 99].includes(weatherCode))
		rainClass = styles.heavy;

	// Add thunderstorm lightning
	const thunderCodes = [95, 96, 99];
	if (thunderCodes.includes(weatherCode)) {
		rainClass = `${rainClass} ${styles.thunderstorm}`;
	}

	if (!rainClass) return null;

	return <div className={`${styles.rain} ${rainClass}`} />;
};
