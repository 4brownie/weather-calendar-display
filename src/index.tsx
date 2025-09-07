// src/index.tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import App from './App';
import './index.scss';

// Create a QueryClient instance with default options
const queryClient = new QueryClient({
	defaultOptions: {
		queries: {
			// Set default refresh interval (e.g., 30 seconds = 30000 milliseconds)
			refetchInterval: 900000,
			// Number of retry attempts for failed queries (e.g., 3 retries)
			retry: 3,
			// Optional: Delay between retries (e.g., 1000ms = 1 second)
			retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 30000), // Exponential backoff
		},
	},
});

const theme = createTheme({
	components: {
		// Apply transparent background globally to MUI Paper-based components
		MuiPaper: {
			styleOverrides: {
				root: {
					backgroundColor: 'transparent',
					boxShadow: 'none', // remove shadows if desired
				},
			},
		},
		MuiCard: {
			styleOverrides: {
				root: {
					backgroundColor: 'transparent',
					boxShadow: 'none',
				},
			},
		},
	},
});

const root = ReactDOM.createRoot(
	document.getElementById('root') as HTMLElement
);
root.render(
	<React.StrictMode>
		<ThemeProvider theme={theme}>
			<QueryClientProvider client={queryClient}>
				<App />
			</QueryClientProvider>
		</ThemeProvider>
	</React.StrictMode>
);
