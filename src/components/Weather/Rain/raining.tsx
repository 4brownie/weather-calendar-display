import React, { useEffect, useRef } from 'react';
import styles from './RainAnimation.module.scss';

// Interface for rain drop properties
interface RainDrop {
	positionX: number;
	positionY: number;
	color: string;
	width: number;
	height: number;
	velocityY: number;
	velocityWidth: number;
	velocityHeight: number;
	size: number;
	hitBoundary: number;
	alpha: number;
	alphaVelocity: number;
	init: () => void;
	draw: () => void;
	update: () => void;
}

// Interface for component props
// interface RainAnimationProps {
// Add props if needed, e.g., weatherCode: string
// }

/**
 * RainAnimation component renders a canvas with animated rain drops.
 * The canvas takes up 33% of the screen width and full height.
 * @param props - Component props
 * @returns A React component with a canvas element
 */
// const RainAnimation: React.FC<RainAnimationProps> = () => {
const RainAnimation: React.FC = () => {
	const canvasRef = useRef<HTMLCanvasElement>(null);
	let canvasContext: CanvasRenderingContext2D | null = null;
	let canvasWidth: number;
	let canvasHeight: number;
	const clearColor = 'rgba(0, 0, 0, 0.1)';
	const maxDrops = 30;
	const drops: RainDrop[] = [];

	/**
	 * Generates a random number between min and max.
	 * @param min - Minimum value
	 * @param max - Maximum value
	 * @returns Random number
	 */
	const getRandomNumber = (min: number, max: number): number => {
		return Math.random() * (max - min) + min;
	};

	/**
	 * Creates a rain drop object with properties and methods.
	 * @returns Rain drop object
	 */
	const createRainDrop = (): RainDrop => ({
		positionX: getRandomNumber(0, canvasWidth),
		positionY: 0,
		color: 'hsl(180, 100%, 50%)',
		width: 2,
		height: 1,
		velocityY: getRandomNumber(4, 5),
		velocityWidth: 3,
		velocityHeight: 1,
		size: 2,
		hitBoundary: getRandomNumber(canvasHeight * 0.8, canvasHeight * 0.9),
		alpha: 1,
		alphaVelocity: 0.96,

		/**
		 * Initializes or resets the rain drop properties.
		 */
		init: function () {
			this.positionX = getRandomNumber(0, canvasWidth);
			this.positionY = 0;
			this.color = 'hsl(180, 100%, 50%)';
			this.width = 2;
			this.height = 1;
			this.velocityY = getRandomNumber(4, 5);
			this.velocityWidth = 3;
			this.velocityHeight = 1;
			this.size = 2;
			this.hitBoundary = getRandomNumber(
				canvasHeight * 0.8,
				canvasHeight * 0.9
			);
			this.alpha = 1;
			this.alphaVelocity = 0.96;
		},

		/**
		 * Draws the rain drop on the canvas, either as a falling rectangle or a splash.
		 */
		draw: function () {
			if (!canvasContext) return;

			if (this.positionY > this.hitBoundary) {
				canvasContext.beginPath();
				canvasContext.moveTo(this.positionX, this.positionY - this.height / 2);

				canvasContext.bezierCurveTo(
					this.positionX + this.width / 2,
					this.positionY - this.height / 2,
					this.positionX + this.width / 2,
					this.positionY + this.height / 2,
					this.positionX,
					this.positionY + this.height / 2
				);

				canvasContext.bezierCurveTo(
					this.positionX - this.width / 2,
					this.positionY + this.height / 2,
					this.positionX - this.width / 2,
					this.positionY - this.height / 2,
					this.positionX,
					this.positionY - this.height / 2
				);

				canvasContext.strokeStyle = `hsla(180, 100%, 50%, ${this.alpha})`;
				canvasContext.stroke();
				canvasContext.closePath();
			} else {
				canvasContext.fillStyle = this.color;
				canvasContext.fillRect(
					this.positionX,
					this.positionY,
					this.size,
					this.size * 5
				);
			}
			this.update();
		},

		/**
		 * Updates the rain drop's position and properties.
		 */
		update: function () {
			if (this.positionY < this.hitBoundary) {
				this.positionY += this.velocityY;
			} else {
				if (this.alpha > 0.03) {
					this.width += this.velocityWidth;
					this.height += this.velocityHeight;
					if (this.width > 100) {
						this.alpha *= this.alphaVelocity;
						this.velocityWidth *= 0.98;
						this.velocityHeight *= 0.98;
					}
				} else {
					this.init();
				}
			}
		},
	});

	/**
	 * Handles canvas resize to maintain 33% of window width and full height.
	 */
	const handleResize = () => {
		if (canvasRef.current) {
			canvasWidth = window.innerWidth * 0.33;
			canvasHeight = window.innerHeight;
			canvasRef.current.width = canvasWidth;
			canvasRef.current.height = canvasHeight;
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
			canvasContext.fillStyle = clearColor;
			canvasContext.fillRect(0, 0, canvasWidth, canvasHeight);
			drops.forEach((drop) => drop.draw());
		}
		requestAnimationFrame(animateDrops);
	};

	useEffect(() => {
		if (canvasRef.current) {
			canvasContext = canvasRef.current.getContext('2d');
			handleResize();
			setupDrops();
			animateDrops();
		}

		window.addEventListener('resize', handleResize);
		return () => window.removeEventListener('resize', handleResize);
	}, []);

	return (
		<div className={styles.rainContainer}>
			<canvas ref={canvasRef} className={styles.rainCanvas} />
		</div>
	);
};

export default RainAnimation;
