// src/components/SportsInfo/SportsInfo.tsx
import React from 'react';
import { useSportsDay } from '../../hooks/useSportsDay';
import styles from './SportsInfo.module.scss';

const renderGame = (game: any, league: string) => {
	if (!game) return <div>{league.toUpperCase()}: No games scheduled</div>;

	const home = game.teams.home.name;
	const away = game.teams.away.name;
	const date = new Date(game.date);
	const status = game.status;

	const homeScore = game.scores?.total?.home?.runs ?? 0;
	const awayScore = game.scores?.total?.away?.runs ?? 0;

	switch (status.toLowerCase()) {
		case 'upcoming':
			return (
				<div>
					{away} @ {home} <br />
					Start:{' '}
					{date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
				</div>
			);
		case 'live':
			return (
				<div>
					{away} @ {home} <br />
					Live: {awayScore} - {homeScore}
				</div>
			);
		case 'final':
		case 'finished':
			return (
				<div>
					{away} @ {home} <br />
					Final: {awayScore} - {homeScore}
				</div>
			);
		default:
			return <div>{league.toUpperCase()}: No games scheduled</div>;
	}
};

const SportsInfo: React.FC = () => {
	const { data, isLoading, isError } = useSportsDay();

	if (isLoading) return <div>Loading sports...</div>;
	if (isError || !data) return <div>Unable to load sports data</div>;

	const leagues: Array<keyof typeof data> = ['mlb', 'nfl', 'nhl'];

	return (
		<div className={styles.sportsContainer}>
			<div className={styles.sportsHeader}>Today&apos;s Games</div>
			<div className={styles.sportsList}>
				{leagues.map((league) => {
					const games = data[league] ?? [];
					return (
						<div key={league}>
							<div className={styles.sportsHeader}>{league.toUpperCase()}</div>
							{games.length > 0 ? (
								games.map((game, idx) => (
									<div key={idx}>{renderGame(game, league)}</div>
								))
							) : (
								<div>No games scheduled</div>
							)}
						</div>
					);
				})}
			</div>
		</div>
	);
};

export default SportsInfo;
