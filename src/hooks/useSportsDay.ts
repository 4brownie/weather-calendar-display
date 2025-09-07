// src/hooks/useSportsDay.ts
import { useQuery } from '@tanstack/react-query';
import { fetchGameData } from '../components/SportsInfo/fetchGameData';

// Helper to get local YYYY-MM-DD
const getLocalDate = () => {
	const today = new Date();
	const year = today.getFullYear();
	const month = String(today.getMonth() + 1).padStart(2, '0'); // 0-based
	const day = String(today.getDate()).padStart(2, '0');
	return `${year}-${month}-${day}`;
};

export const useSportsDay = () => {
	const date = getLocalDate();

	return useQuery({
		queryKey: ['sportsDay', date],
		queryFn: async () => {
			const data = await fetchGameData(date);
			return data;
		},
		staleTime: 15 * 60 * 1000, // 15 minutes
		refetchInterval: 15 * 60 * 1000, // 15 minutes
	});
};
