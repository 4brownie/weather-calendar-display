// src/components/SportsInfo/mockData.ts
export interface Game {
	team: string;
	opponent: string;
	startTime: string; // ISO string
	status: 'upcoming' | 'live' | 'finished';
	score?: { team: number; opponent: number }; // only for live/finished
}

export interface SportsDay {
	mlb?: Game | null;
	nfl?: Game | null;
	nhl?: Game | null;
}

// Mock example for a day
export const mockSportsDay: SportsDay = {
	mlb: {
		team: 'Twins',
		opponent: 'Royals',
		startTime: new Date(
			new Date().getTime() + 2 * 60 * 60 * 1000
		).toISOString(), // 2h from now
		status: 'upcoming',
	},
	nfl: null, // no game today
	nhl: {
		team: 'Wild',
		opponent: 'Blues',
		startTime: new Date().toISOString(),
		status: 'live',
		score: { team: 2, opponent: 1 },
	},
};
