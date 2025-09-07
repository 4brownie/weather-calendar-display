// server/server.js
import express from 'express';
import axios from 'axios';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());

const API_KEY = process.env.SPORTSBLAZE_API_TOKEN;

app.get('/api/sports/:league', async (req, res) => {
	const { league } = req.params;
	const date = req.query.date; // YYYY-MM-DD

	try {
		const response = await axios.get(
			`https://api.sportsblaze.com/${league}/v1/schedule/daily/${date}.json`,
			{ params: { key: API_KEY } }
		);

		// If games exist, return them
		if (!response.data?.games) {
			return res.json({ games: [] });
		}

		res.json(response.data);
	} catch (err) {
		console.error(
			'Error fetching from SportsBlaze:',
			err.response?.data || err.message
		);

		// Handle 404 (no games scheduled) as empty array
		if (err.response?.status === 404) {
			return res.json({ games: [] });
		}

		// Other errors
		res.status(500).json({ error: 'Failed to fetch sports data' });
	}
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
