// src/components/Weather/Clouds/Clouds.tsx
import React from 'react';
import classNames from 'classnames';
import styles from '../Weather.module.scss';

interface CloudsProps {
	opacity: number;
}

const Clouds: React.FC<CloudsProps> = ({ opacity }) => {
	return (
		<>
			<div
				className={classNames(styles.cloud, styles.cloud1)}
				style={{ opacity }}
			/>
			<div
				className={classNames(styles.cloud, styles.cloud2)}
				style={{ opacity }}
			/>
			<div
				className={classNames(styles.cloud, styles.cloud3)}
				style={{ opacity }}
			/>
			<div
				className={classNames(styles.cloud, styles.cloud4)}
				style={{ opacity }}
			/>
			<div
				className={classNames(styles.cloud, styles.cloud5)}
				style={{ opacity }}
			/>
			<div
				className={classNames(styles.cloud, styles.cloud6)}
				style={{ opacity }}
			/>
		</>
	);
};

export default Clouds;
