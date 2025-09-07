import React, { useEffect, useRef } from 'react';
import styles from './Rain.module.scss';

interface RainDrop {
	draw: () => void;
	update: () => void;
	init: () => void;
}

interface RainProps {
	weatherCode: number;
}

const Rain: React.FC<RainProps> = ({ weatherCode }) => {
	const canvasRef = useRef<HTMLCanvasElement>(null);
	let canvasContext: CanvasRenderingContext2D | null = null;
	let canvasWidth: number;
	let canvasHeight: number;
	const drops: RainDrop[] = [];

	// Determine rain intensity based on weatherCode
	const isRain = [
		51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82, 95, 96, 99,
	].includes(weatherCode);
	const isThunderstorm = [95, 96, 99].includes(weatherCode);

	const rainIntensity = [51, 56, 61, 80, 95].includes(weatherCode)
		? 'light'
		: [53, 63, 81, 96].includes(weatherCode)
		? 'medium'
		: [55, 57, 65, 67, 82, 99].includes(weatherCode)
		? 'heavy'
		: 'none';

	const maxDrops =
		rainIntensity === 'light'
			? 25
			: rainIntensity === 'medium'
			? 50
			: rainIntensity === 'heavy'
			? 500
			: 0;

	const dropSize = 3;
	const velocityRange =
		rainIntensity === 'light'
			? { min: 2, max: 3 }
			: rainIntensity === 'medium'
			? { min: 4, max: 5 }
			: { min: 6, max: 7 };

	const getRandomNumber = (min: number, max: number): number =>
		Math.random() * (max - min) + min;

	const createRainDrop = (): RainDrop => {
		let positionX = getRandomNumber(0, canvasWidth);
		let positionY = getRandomNumber(0, canvasHeight); // Start anywhere vertically
		const color = 'hsl(0, 0%, 100%)';
		const size = dropSize;

		const init = () => {
			positionX = getRandomNumber(0, canvasWidth);
			positionY = getRandomNumber(0, canvasHeight);
		};

		const draw = () => {
			if (!canvasContext) return;
			canvasContext.fillStyle = color;
			canvasContext.fillRect(positionX, positionY, size, size * 5);
			update();
		};

		const update = () => {
			positionY += getRandomNumber(velocityRange.min, velocityRange.max);
			if (positionY > canvasHeight) init();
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

	const animateDrops = () => {
		if (canvasContext) {
			canvasContext.clearRect(0, 0, canvasWidth, canvasHeight);
			drops.forEach((drop) => drop.draw());
		}
		requestAnimationFrame(animateDrops);
	};

	// Main effect: reset drops when weatherCode changes
	useEffect(() => {
		if (!canvasRef.current || !isRain) return;

		canvasContext = canvasRef.current.getContext('2d');
		handleResize();

		// Clear old drops
		drops.length = 0;

		// Create new drops
		for (let i = 0; i < maxDrops; i++) {
			const drop = createRainDrop();
			drop.init();
			drops.push(drop);
		}

		// Start animation
		animateDrops();

		// Cleanup on unmount
		return () => {
			drops.length = 0;
		};
	}, [weatherCode, isRain]);

	// Listen to window resize
	useEffect(() => {
		window.addEventListener('resize', handleResize);
		return () => window.removeEventListener('resize', handleResize);
	}, []);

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
