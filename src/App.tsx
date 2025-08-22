// src/App.tsx
import React from 'react';
import Weather from './components/Weather/Weather';
import GoogleCalendar from './components/GoogleCalendar/GoogleCalendar';
import styles from './App.module.scss';

const App: React.FC = () => {
	return (
		<div className={styles.appContainer}>
			<div className={styles.weatherSection}>
				<Weather />
			</div>
			<div className={styles.calendarSection}>
				<GoogleCalendar />
			</div>
		</div>
	);
};

export default App;
