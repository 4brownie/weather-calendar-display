// src/index.tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import App from './App';
import './index.scss';

const queryClient = new QueryClient();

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
