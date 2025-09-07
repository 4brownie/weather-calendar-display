// src/utils/fetchGameData.ts
import axios from 'axios';

const API_BASE = 'http://localhost:4000/api'; // your Express server

const fetchSchedule = async (league: string, date: string) => {
	try {
		const response = await axios.get(`${API_BASE}/sports/${league}`, {
			params: { date },
		});
		return response.data?.games || [];
	} catch (error) {
		console.error(`Error fetching ${league} schedule:`, error);
		return [];
	}
};

const filterTeams = (league: string, games: any[]) => {
	const targetTeams: Record<string, string[]> = {
		mlb: ['Minnesota Twins'],
		nfl: ['Minnesota Vikings'],
		nhl: ['Minnesota Wild'],
	};

	const teams = targetTeams[league.toLowerCase()] || [];

	// Filter only the target team games
	const teamGames = games.filter(
		(game: any) =>
			teams.includes(game.teams.home.name) ||
			teams.includes(game.teams.away.name)
	);
	console.log('teamGames: ', teamGames);

	if (teamGames.length === 0) return []; // No games at all

	// Get local date string YYYY-MM-DD
	const today = new Date();
	const todayStr = `${today.getFullYear()}-${String(
		today.getMonth() + 1
	).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

	// Filter all games for today
	const todaysGames = teamGames.filter((game: any) => {
		const gameDate = new Date(game.date);
		const gameStr = `${gameDate.getFullYear()}-${String(
			gameDate.getMonth() + 1
		).padStart(2, '0')}-${String(gameDate.getDate()).padStart(2, '0')}`;
		return gameStr === todayStr;
	});
	console.log('todaysGames: ', todaysGames);
	if (todaysGames.length > 0) return todaysGames;

	// Otherwise return the next upcoming game (earliest date)
	const sortedGames = teamGames.sort(
		(a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
	);
	console.log('sortedGames: ', sortedGames);
	return [sortedGames[0]];
};

export const fetchGameData = async (date: string) => {
	const leagues = ['mlb', 'nfl', 'nhl'];
	const schedulePromises = leagues.map((league) => fetchSchedule(league, date));

	const [mlbSchedule, nflSchedule, nhlSchedule] = await Promise.all(
		schedulePromises
	);
	console.log('mlbSchedule: ', mlbSchedule);

	return {
		mlb: filterTeams('mlb', mlbSchedule),
		nfl: filterTeams('nfl', nflSchedule),
		nhl: filterTeams('nhl', nhlSchedule),
	};
};
