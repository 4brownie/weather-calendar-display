import React, { useEffect, useRef } from 'react';
import styles from './Rain.module.scss';

// Interface for rain drop methods
interface RainDrop {
	draw: () => void;
	update: () => void;
	init: () => void;
}

// Interface for component props
interface RainProps {
	weatherCode: number;
}

/**
 * Rain component renders a canvas with animated white rain drops and optional lightning for thunderstorms.
 * The canvas fills the entire weather container (top 1/3 of the application height, full width) with a transparent background.
 * @param props - Component props including weatherCode
 * @returns A React component with a canvas element and optional lightning overlay
 */
const Rain: React.FC<RainProps> = ({ weatherCode }) => {
	const canvasRef = useRef<HTMLCanvasElement>(null);
	let canvasContext: CanvasRenderingContext2D | null = null;
	let canvasWidth: number;
	let canvasHeight: number;
	const drops: RainDrop[] = [];

	// Determine rain intensity based on weatherCode
	const isRain = [
		51, 53, 55, 56, 57, 61, 63, 65, 67, 71, 80, 81, 82, 95, 96, 99,
	].includes(weatherCode);
	const isThunderstorm = [95, 96, 99].includes(weatherCode);
	const rainIntensity = [51, 56, 61, 71, 80, 95].includes(weatherCode)
		? 'light'
		: [53, 63, 81, 96].includes(weatherCode)
		? 'medium'
		: [55, 57, 65, 67, 82, 99].includes(weatherCode)
		? 'heavy'
		: 'none';

	// Configure rain parameters based on intensity
	const maxDrops =
		rainIntensity === 'light'
			? 10
			: rainIntensity === 'medium'
			? 30
			: rainIntensity === 'heavy'
			? 50
			: 0;
	const dropSize = 3; // Fixed size for all intensities
	const velocityRange =
		rainIntensity === 'light'
			? { min: 2, max: 3 }
			: rainIntensity === 'medium'
			? { min: 4, max: 5 }
			: { min: 6, max: 7 };

	/**
	 * Generates a random number between min and max.
	 * @param min - Minimum value
	 * @param max - Maximum value
	 * @returns Random number
	 */
	const getRandomNumber = (min: number, max: number): number =>
		Math.random() * (max - min) + min;

	/**
	 * Creates a rain drop with properties and methods using closures.
	 * @returns Rain drop object with draw, update, and init methods
	 */
	const createRainDrop = (): RainDrop => {
		let positionX = getRandomNumber(0, canvasWidth);
		let positionY = 0;
		const color = 'hsl(0, 0%, 100%)'; // White drops
		const size = dropSize;

		/**
		 * Initializes or resets the rain drop properties.
		 */
		const init = () => {
			positionX = getRandomNumber(0, canvasWidth);
			positionY = 0;
		};

		/**
		 * Draws the rain drop as a white rectangle on the canvas.
		 */
		const draw = () => {
			if (!canvasContext) return;
			canvasContext.fillStyle = color;
			canvasContext.fillRect(positionX, positionY, size, size * 5);
			update();
		};

		/**
		 * Updates the rain drop's position, resetting when it reaches the canvas bottom.
		 */
		const update = () => {
			positionY += getRandomNumber(velocityRange.min, velocityRange.max);
			if (positionY > canvasHeight) {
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
	 * Sets up the initial rain drops with staggered creation.
	 */
	const setupDrops = () => {
		for (let i = 0; i < maxDrops; i++) {
			setTimeout(() => {
				const drop = createRainDrop();
				drop.init();
				drops.push(drop);
			}, i * 200);
		}
	};

	/**
	 * Animates the rain drops by clearing the canvas and redrawing each drop.
	 */
	const animateDrops = () => {
		if (canvasContext) {
			canvasContext.clearRect(0, 0, canvasWidth, canvasHeight); // Ensures transparent background
			drops.forEach((drop) => drop.draw());
		}
		requestAnimationFrame(animateDrops);
	};

	useEffect(() => {
		if (canvasRef.current && isRain) {
			canvasContext = canvasRef.current.getContext('2d');
			handleResize();
			setupDrops();
			animateDrops();
		}

		window.addEventListener('resize', handleResize);
		return () => window.removeEventListener('resize', handleResize);
	}, [isRain]);

	if (!isRain) return null;

	return (
		<div
			className={`${styles.rain} ${isThunderstorm ? styles.thunderstorm : ''}`}
		>
			<canvas ref={canvasRef} className={styles.rainCanvas} />
		</div>
	);
};

export default Rain;
