// src/hooks/useSportsSchedule.ts
import { useQuery } from '@tanstack/react-query';
import {
	getMlbSchedule,
	getNflSchedule,
	getNhlSchedule,
} from '../services/sportsApi';

export const useMlbSchedule = (date: string) => {
	return useQuery({
		queryKey: ['mlbSchedule', date],
		queryFn: async () => {
			const data = await getMlbSchedule(date);
			return data;
		},
		refetchInterval: 15 * 60 * 1000, // 15 minutes
		staleTime: 15 * 60 * 1000, // Cache for 15 minutes
	});
};

export const useNflSchedule = (date: string) => {
	return useQuery({
		queryKey: ['nflSchedule', date],
		queryFn: async () => {
			const data = await getNflSchedule(date);
			return data;
		},
		refetchInterval: 15 * 60 * 1000,
		staleTime: 15 * 60 * 1000,
	});
};

export const useNhlSchedule = (date: string) => {
	return useQuery({
		queryKey: ['nhlSchedule', date],
		queryFn: async () => {
			const data = await getNhlSchedule(date);
			return data;
		},
		refetchInterval: 15 * 60 * 1000,
		staleTime: 15 * 60 * 1000,
	});
};
