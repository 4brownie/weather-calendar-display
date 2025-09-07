import React from 'react';
import Weather from './components/Weather/Weather';
import GoogleCalendar from './components/GoogleCalendar/GoogleCalendar';
import styles from './App.module.scss';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import SportsInfo from './components/SportsInfo/SportsInfo';

const App: React.FC = () => {
	return (
		<div className={styles.appContainer}>
			<div className={styles.weatherSection}>
				<Weather />
			</div>
			<div className={styles.sportsSection}>
				<SportsInfo />
			</div>
			<div className={styles.calendarSection}>
				<GoogleCalendar />
			</div>
			<ReactQueryDevtools initialIsOpen={false} />
		</div>
	);
};

export default App;
