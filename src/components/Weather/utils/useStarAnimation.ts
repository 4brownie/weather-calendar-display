// src/components/Weather/utils/useStarAnimation.ts
import { useEffect } from 'react';
import styles from '../Weather.module.scss';

export const useStarAnimation = (isDay: number | undefined, data: any) => {
	useEffect(() => {
		if (!data?.current || isDay) return;

		const count = 100;
		const scene = document.querySelector(`.${styles.weatherContainer}`);
		if (!scene) return;

		for (let i = 0; i < count; i++) {
			const star = document.createElement('div');
			star.className = styles.star;
			const x = Math.floor(Math.random() * window.innerWidth);
			const y = Math.floor(Math.random() * window.innerHeight);
			const duration = Math.random() * 10;
			const size = Math.random() * 2;

			star.style.left = `${x}px`;
			star.style.top = `${y}px`;
			star.style.width = `${1 + size}px`;
			star.style.height = `${1 + size}px`;
			star.style.animationDuration = `${5 + duration}s`;
			star.style.animationDelay = `${duration}s`;

			scene.appendChild(star);
		}

		return () => {
			const stars = scene.querySelectorAll(`.${styles.star}`);
			stars.forEach((star) => star.remove());
		};
	}, [data, isDay]);
};
