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

export const getWeatherIcon = (
	code: number
): React.FC<SVGProps<SVGSVGElement>> => {
	const iconMap: { [key: number]: React.FC<SVGProps<SVGSVGElement>> } = {
		0: SunnyIcon,
		1: PartlyCloudyIcon,
		2: PartlyCloudyIcon,
		3: CloudyIcon,
		45: CloudyIcon,
		48: CloudyIcon,
		51: RainyIcon,
		53: RainyIcon,
		55: RainyIcon,
		56: RainyIcon,
		57: RainyIcon,
		61: RainyIcon,
		63: RainyIcon,
		65: RainyIcon,
		66: RainyIcon,
		67: RainyIcon,
		80: RainyIcon,
		81: RainyIcon,
		82: RainyIcon,
		71: SnowyIcon,
		73: SnowyIcon,
		75: SnowyIcon,
		77: SnowyIcon,
		85: SnowyIcon,
		86: SnowyIcon,
		95: WindyIcon,
		96: WindyIcon,
		99: WindyIcon,
		// Optional: Use SunshowerIcon for rain with sun (e.g., code 80)
		// 80: SunshowerIcon,
	};
	return iconMap[code] || SunnyIcon; // Default to SunnyIcon
};

export const getWeatherAnimation = (code: number): string => {
	const animationMap: { [key: number]: string } = {
		51: 'rain',
		53: 'rain',
		55: 'rain',
		56: 'rain',
		57: 'rain',
		61: 'rain',
		63: 'rain',
		65: 'rain',
		66: 'rain',
		67: 'rain',
		80: 'rain',
		81: 'rain',
		82: 'rain',
		45: 'fog',
		48: 'fog',
		71: 'snow',
		73: 'snow',
		75: 'snow',
		77: 'snow',
		85: 'snow',
		86: 'snow',
		0: '',
		1: '',
		2: '',
		3: '',
		95: '',
		96: '',
		99: '',
	};
	return animationMap[code] || '';
};
