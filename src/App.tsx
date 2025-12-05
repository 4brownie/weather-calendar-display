import React from 'react';
import Weather from './components/Weather/Weather';
import GoogleCalendar from './components/GoogleCalendar/GoogleCalendar';
import styles from './App.module.scss';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
// import SportsInfo from './components/SportsInfo/SportsInfo';

const App: React.FC = () => {
	return (
		<div className={styles.appContainer}>
			<Weather />
			{/* <SportsInfo /> */}
			<GoogleCalendar />
			<ReactQueryDevtools initialIsOpen={false} />
		</div>
	);
};

export default App;
