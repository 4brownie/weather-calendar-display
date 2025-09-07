// src/components/SportsInfo/SportsInfo.tsx
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import styles from './SportsInfo.module.scss';

// Types
interface Game {
	team: string;
	opponent: string;
	startTime: string; // ISO string
	status: 'upcoming' | 'live' | 'finished';
	score?: { team: number; opponent: number };
}

interface SportsDay {
	mlb?: Game | null;
	nfl?: Game | null;
	nhl?: Game | null;
}

// Helper function to format time
const formatTime = (iso: string) => {
	const date = new Date(iso);
	return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};

// Fetch functions
const API_KEY = process.env.REACT_APP_SPORTSBLAZE_API_TOKEN;

const fetchSchedule = async (
	league: 'mlb' | 'nfl' | 'nhl'
): Promise<Game | null> => {
	const date = new Date().toISOString().split('T')[0];
	try {
		const response = await axios.get(
			`https://api.sportsblaze.com/${league}/v1/schedule/daily/${date}.json`,
			{ params: { key: API_KEY } }
		);

		const games = response.data?.games;
		if (!games || games.length === 0) return null;

		// For simplicity, take the first game of the day
		const game = games[0];
		return {
			team: game.homeTeam,
			opponent: game.awayTeam,
			startTime: game.startTime,
			status: game.status as Game['status'],
			score:
				game.status === 'live' || game.status === 'finished'
					? { team: game.homeScore, opponent: game.awayScore }
					: undefined,
		};
	} catch (error) {
		console.error(`Error fetching ${league} schedule:`, error);
		return null;
	}
};

// React Query Hook
const useSportsDay = () => {
	return useQuery<SportsDay>({
		queryKey: ['sportsDay'],
		queryFn: async () => {
			const [mlb, nfl, nhl] = await Promise.all([
				fetchSchedule('mlb'),
				fetchSchedule('nfl'),
				fetchSchedule('nhl'),
			]);
			return { mlb, nfl, nhl };
		},
		refetchInterval: 15 * 60 * 1000, // 15 minutes
		staleTime: 15 * 60 * 1000,
	});
};

// Render game info
const renderGame = (game: Game | null, league: string) => {
	if (!game) return <div>{league.toUpperCase()}: No games scheduled</div>;

	switch (game.status) {
		case 'upcoming':
			return (
				<div>
					{game.team} vs {game.opponent} <br />
					Start: {formatTime(game.startTime)}
				</div>
			);
		case 'live':
			return (
				<div>
					{game.team} vs {game.opponent} <br />
					Live: {game.score?.team} - {game.score?.opponent}
				</div>
			);
		case 'finished':
			return (
				<div>
					{game.team} vs {game.opponent} <br />
					Final: {game.score?.team} - {game.score?.opponent}
				</div>
			);
		default:
			return <div>{league.toUpperCase()}: No games scheduled</div>;
	}
};

// SportsInfo Component
const SportsInfo: React.FC = () => {
	const { data, isLoading, isError } = useSportsDay();

	if (isLoading) return <div>Loading sports...</div>;
	if (isError || !data) return <div>Unable to load sports data</div>;

	const leagues: Array<keyof SportsDay> = ['mlb', 'nfl', 'nhl'];

	return (
		<div className={styles.sportsContainer}>
			<div className={styles.sportsHeader}>Today&apos;s Games</div>
			<div className={styles.sportsList}>
				{leagues.map((league) => (
					<div key={league}>
						<div className={styles.sportsHeader}>{league.toUpperCase()}</div>
						{renderGame(data[league] ?? null, league)}
					</div>
				))}
			</div>
		</div>
	);
};

export default SportsInfo;
