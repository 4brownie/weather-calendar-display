// src/components/Weather/utils/weatherUtils.ts
import React from 'react';
import { SVGProps } from 'react';
import {
	SunnyIcon,
	PartlyCloudyIcon,
	CloudyIcon,
	WindyIcon,
	RainyIcon,
	// SunshowerIcon,
	SnowyIcon,
} from './weatherIcons';

export const getWeatherDescription = (code: number): string => {
	const weatherCodes: { [key: number]: string } = {
		0: 'Clear sky',
		1: 'Mainly clear',
		2: 'Partly cloudy',
		3: 'Overcast',
		45: 'Fog',
		48: 'Depositing rime fog',
		51: 'Light drizzle',
		53: 'Moderate drizzle',
		55: 'Dense drizzle',
		56: 'Light freezing drizzle',
		57: 'Dense freezing drizzle',
		61: 'Slight rain',
		63: 'Moderate rain',
		65: 'Heavy rain',
		66: 'Light freezing rain',
		67: 'Heavy freezing rain',
		71: 'Slight snow fall',
		73: 'Moderate snow fall',
		75: 'Heavy snow fall',
		77: 'Snow grains',
		80: 'Slight rain showers',
		81: 'Moderate rain showers',
		82: 'Violent rain showers',
		85: 'Slight snow showers',
		86: 'Heavy snow showers',
		95: 'Slight or moderate thunderstorm',
		96: 'Thunderstorm with slight hail',
		99: 'Thunderstorm with heavy hail',
	};
	return weatherCodes[code] || 'Unknown';
};

const rainCodes = [51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82];
const snowCodes = [71, 73, 75, 77, 85, 86];
const stormCodes = [95, 96, 99];

export const getWeatherIcon = (
	code: number
): React.FC<SVGProps<SVGSVGElement>> => {
	if (rainCodes.includes(code)) return RainyIcon;
	if (snowCodes.includes(code)) return SnowyIcon;
	if (stormCodes.includes(code)) return WindyIcon;
	if ([1, 2].includes(code)) return PartlyCloudyIcon;
	if ([3, 45, 48].includes(code)) return CloudyIcon;
	if (code === 0) return SunnyIcon;
	return SunnyIcon;
};
