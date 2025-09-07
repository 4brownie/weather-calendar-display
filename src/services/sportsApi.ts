import axios from 'axios';

const axiosInstance = axios.create({
	baseURL: 'https://api.sportsblaze.com', // base URL for SportsBlaze
	headers: {
		Authorization: `Bearer ${process.env.REACT_APP_SPORTSBLAZE_API_TOKEN}`,
	},
});

export const getMlbSchedule = async (date: string) => {
	const response = await axiosInstance.get(
		`/mlb/v1/schedule/daily/${date}.json`
	);
	return response.data;
};

export const getNflSchedule = async (date: string) => {
	const response = await axiosInstance.get(
		`/nfl/v1/schedule/daily/${date}.json`
	);
	return response.data;
};

export const getNhlSchedule = async (date: string) => {
	const response = await axiosInstance.get(
		`/nhl/v1/schedule/daily/${date}.json`
	);
	return response.data;
};
