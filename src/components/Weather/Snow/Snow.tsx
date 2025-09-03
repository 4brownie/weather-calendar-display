import React, { useEffect, useRef } from 'react';
import styles from './Snow.module.scss';

// Interface for snowflake methods
interface Snowflake {
	draw: () => void;
	update: () => void;
	init: () => void;
}

// Interface for component props
interface SnowProps {
	weatherCode: number;
}

/**
 * Snow component renders a canvas with animated white snowflakes and optional lightning for thunderstorms.
 * The canvas fills the entire weather container (top 1/3 of the application height, full width) with a transparent background.
 * @param props - Component props including weatherCode
 * @returns A React component with a canvas element and optional lightning overlay
 */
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

	// Configure snow parameters based on intensity
	const maxSnowflakes =
		snowIntensity === 'light'
			? 20
			: snowIntensity === 'medium'
			? 200
			: snowIntensity === 'heavy'
			? 400
			: 0;
	const snowflakeSize = 5;
	const velocityRangeY = { min: 0.1, max: 0.5 };
	const velocityRangeX = { min: -0.5, max: 0.5 };

	/**
	 * Generates a random number between min and max.
	 * @param min - Minimum value
	 * @param max - Maximum value
	 * @returns Random number
	 */
	const getRandomNumber = (min: number, max: number): number =>
		Math.random() * (max - min) + min;

	/**
	 * Creates a snowflake with properties and methods using closures.
	 * @returns Snowflake object with draw, update, and init methods
	 */
	const createSnowflake = (): Snowflake => {
		let positionX = getRandomNumber(0, canvasWidth);
		let positionY = getRandomNumber(-canvasHeight, 0); // Start above canvas
		const color = 'hsl(0, 0%, 100%)';
		const size = snowflakeSize;

		/**
		 * Initializes or resets the snowflake properties.
		 */
		const init = () => {
			positionX = getRandomNumber(0, canvasWidth);
			positionY = getRandomNumber(-canvasHeight, 0); // Start above canvas for continuous effect
		};

		/**
		 * Draws the snowflake as a white circle on the canvas.
		 */
		const draw = () => {
			if (!canvasContext) return;
			canvasContext.beginPath();
			canvasContext.arc(positionX, positionY, size, 0, 2 * Math.PI);
			canvasContext.fillStyle = color;
			canvasContext.globalAlpha = 0.8; // Match CSS opacity
			canvasContext.fill();
			canvasContext.closePath();
			canvasContext.globalAlpha = 1; // Reset to avoid affecting other snowflakes
			update();
		};

		/**
		 * Updates the snowflake's position, resetting when it reaches the canvas bottom or sides.
		 */
		const update = () => {
			positionY += getRandomNumber(velocityRangeY.min, velocityRangeY.max);
			positionX += getRandomNumber(velocityRangeX.min, velocityRangeX.max); // Lateral drift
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

	/**
	 * Handles canvas resize to match the weather container's dimensions (full width, top 1/3 height).
	 */
	const handleResize = () => {
		if (canvasRef.current) {
			const weatherContainer = document.getElementById('weather-container');
			if (weatherContainer) {
				canvasWidth = weatherContainer.clientWidth;
				canvasHeight = weatherContainer.clientHeight; // Matches top 1/3 of app
				canvasRef.current.width = canvasWidth;
				canvasRef.current.height = canvasHeight;
			}
		}
	};

	/**
	 * Sets up the initial snowflakes with staggered creation.
	 */
	const setupSnowflakes = () => {
		for (let i = 0; i < maxSnowflakes; i++) {
			setTimeout(() => {
				const snowflake = createSnowflake();
				snowflake.init();
				snowflakes.push(snowflake);
			}, i * 100); // Faster stagger for snow
		}
	};

	/**
	 * Animates the snowflakes by clearing the canvas and redrawing each snowflake.
	 */
	const animateSnowflakes = () => {
		if (canvasContext) {
			canvasContext.clearRect(0, 0, canvasWidth, canvasHeight); // Ensures transparent background
			snowflakes.forEach((snowflake) => snowflake.draw());
		}
		requestAnimationFrame(animateSnowflakes);
	};

	useEffect(() => {
		if (canvasRef.current && isSnow) {
			canvasContext = canvasRef.current.getContext('2d');
			handleResize();
			setupSnowflakes();
			animateSnowflakes();
		}

		window.addEventListener('resize', handleResize);
		return () => window.removeEventListener('resize', handleResize);
	}, [isSnow]);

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
