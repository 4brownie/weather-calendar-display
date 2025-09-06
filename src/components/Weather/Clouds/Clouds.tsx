// src/components/Weather/Clouds/Clouds.tsx
import React from 'react';
import classNames from 'classnames';
import styles from './Clouds.module.scss';

interface CloudsProps {
	opacity: number;
	count: number;
	forestHeight: number;
}

const Clouds: React.FC<CloudsProps> = ({ opacity, count, forestHeight }) => {
	const clouds = Array.from({ length: count });

	return (
		<>
			{clouds.map((_, i) => (
				<div
					key={i}
					className={classNames(
						styles.cloud,
						styles[`cloud${(i % count) + 1}`]
					)}
					style={{ opacity, bottom: forestHeight }}
				></div>
			))}
		</>
	);
};

export default Clouds;
