import classNames from 'classnames';
import styles from './SunMoon.module.scss';

interface MoonProps {
	phase:
		| 'new'
		| 'crescent'
		| 'first-quarter'
		| 'gibbous'
		| 'full'
		| 'last-quarter'
		| 'waning-gibbous'
		| 'waning-crescent';
}

export const Moon: React.FC<MoonProps> = ({ phase }) => {
	return <div className={classNames(styles.moon, styles[phase])} />;
};
