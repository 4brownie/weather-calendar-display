import React, { useEffect, useRef } from 'react';
import styles from './Snow.module.scss';

interface Snowflake {
	draw: () => void;
	update: () => void;
	init: () => void;
}

interface SnowProps {
	weatherCode: number;
}

const Snow: React.FC<SnowProps> = ({ weatherCode }) => {
	const canvasRef = useRef<HTMLCanvasElement>(null);
	let canvasContext: CanvasRenderingContext2D | null = null;
	let canvasWidth: number;
	let canvasHeight: number;
	const snowflakes: Snowflake[] = [];

	// Determine snow intensity based on weatherCode
	const isSnow = [71, 73, 75, 77, 85, 86].includes(weatherCode);
	const isThunderstorm = [95, 96, 99].includes(weatherCode);

	const snowIntensity = [71, 77, 85].includes(weatherCode)
		? 'light'
		: [73].includes(weatherCode)
		? 'medium'
		: [75, 86].includes(weatherCode)
		? 'heavy'
		: 'none';

	const maxSnowflakes =
		snowIntensity === 'light'
			? 50
			: snowIntensity === 'medium'
			? 300
			: snowIntensity === 'heavy'
			? 700
			: 0;

	const snowflakeSize = 5;
	const velocityRangeY =
		snowIntensity === 'light'
			? { min: 0.3, max: 0.7 }
			: snowIntensity === 'medium'
			? { min: 0.7, max: 1.2 }
			: { min: 1.5, max: 2.5 };
	const velocityRangeX = { min: -0.5, max: 0.5 };

	const getRandomNumber = (min: number, max: number) =>
		Math.random() * (max - min) + min;

	const createSnowflake = (): Snowflake => {
		let positionX = getRandomNumber(0, canvasWidth);
		let positionY = getRandomNumber(-canvasHeight, 0); // start above canvas
		const color = 'hsl(0, 0%, 100%)';
		const size = snowflakeSize;

		const init = () => {
			positionX = getRandomNumber(0, canvasWidth);
			positionY = getRandomNumber(-canvasHeight, 0);
		};

		const draw = () => {
			if (!canvasContext) return;
			canvasContext.beginPath();
			canvasContext.arc(positionX, positionY, size, 0, 2 * Math.PI);
			canvasContext.fillStyle = color;
			canvasContext.globalAlpha = 0.8;
			canvasContext.fill();
			canvasContext.closePath();
			canvasContext.globalAlpha = 1;
			update();
		};

		const update = () => {
			positionY += getRandomNumber(velocityRangeY.min, velocityRangeY.max);
			positionX += getRandomNumber(velocityRangeX.min, velocityRangeX.max);
			if (
				positionY > canvasHeight ||
				positionX < -size ||
				positionX > canvasWidth + size
			) {
				init();
			}
		};

		return { draw, update, init };
	};

	const handleResize = () => {
		if (canvasRef.current) {
			const weatherContainer = document.getElementById('weather-container');
			if (weatherContainer) {
				canvasWidth = weatherContainer.clientWidth;
				canvasHeight = weatherContainer.clientHeight;
				canvasRef.current.width = canvasWidth;
				canvasRef.current.height = canvasHeight;
			}
		}
	};

	const animateSnowflakes = () => {
		if (canvasContext) {
			canvasContext.clearRect(0, 0, canvasWidth, canvasHeight);
			snowflakes.forEach((snowflake) => snowflake.draw());
		}
		requestAnimationFrame(animateSnowflakes);
	};

	useEffect(() => {
		if (!canvasRef.current || !isSnow) return;

		canvasContext = canvasRef.current.getContext('2d');
		handleResize();

		// Reset snowflakes on weatherCode change
		snowflakes.length = 0;

		for (let i = 0; i < maxSnowflakes; i++) {
			const snowflake = createSnowflake();
			snowflake.init();
			snowflakes.push(snowflake);
		}

		animateSnowflakes();

		return () => {
			snowflakes.length = 0;
		};
	}, [weatherCode, isSnow]);

	useEffect(() => {
		window.addEventListener('resize', handleResize);
		return () => window.removeEventListener('resize', handleResize);
	}, []);

	if (!isSnow) return null;

	return (
		<div
			className={`${styles.snow} ${isThunderstorm ? styles.thunderstorm : ''}`}
		>
			<canvas ref={canvasRef} className={styles.snowCanvas} />
		</div>
	);
};

export default Snow;
