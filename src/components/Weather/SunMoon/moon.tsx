import classNames from 'classnames';
import styles from './SunMoon.module.scss';

interface MoonProps {
	phase: string;
	// | 'new'
	// | 'crescent'
	// | 'firstquarter'
	// | 'gibbous'
	// | 'full'
	// | 'lastquarter'
	// | 'waninggibbous'
	// | 'waningcrescent';
}

export const Moon: React.FC<MoonProps> = ({ phase }) => {
	return <div className={classNames(styles.moon, styles[phase])} />;
};
