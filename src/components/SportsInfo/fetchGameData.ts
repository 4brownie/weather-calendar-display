// src/utils/fetchGameData.ts
import axios from 'axios';
import { getLocalDateString } from '../../utils/getLocalDateString';

const API_KEY = process.env.REACT_APP_SPORTSBLAZE_API_TOKEN;

const fetchSchedule = async (league: string) => {
	const date = getLocalDateString(); // local date

	try {
		const response = await axios.get(
			`https://api.sportsblaze.com/${league}/v1/schedule/daily/${date}.json`,
			{ params: { key: API_KEY } }
		);
		return response.data;
	} catch (error) {
		console.error(`Error fetching ${league} schedule:`, error);
		return [];
	}
};

export const fetchGameData = async () => {
	const leagues = ['mlb', 'nfl', 'nhl'];
	const schedulePromises = leagues.map((league) => fetchSchedule(league));

	const [mlbSchedule, nflSchedule, nhlSchedule] = await Promise.all(
		schedulePromises
	);

	return { mlb: mlbSchedule, nfl: nflSchedule, nhl: nhlSchedule };
};
