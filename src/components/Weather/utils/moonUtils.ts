import { LunarPhase, Moon } from 'lunarphase-js';

export const getMoonPhase = (date: Date): number => {
	const phase = Moon.lunarPhase(date); // Returns enum like 'FULL_MOON'
	// Map to 0-1 (custom logic, e.g., 0 for new, 1 for full)
	switch (phase) {
		case LunarPhase.NEW:
			return 0;
		case LunarPhase.WAXING_CRESCENT:
			return 0.25;
		case LunarPhase.FIRST_QUARTER:
			return 0.5;
		case LunarPhase.WAXING_GIBBOUS:
			return 0.75;
		case LunarPhase.FULL:
			return 1;
		case LunarPhase.WANING_GIBBOUS:
			return 0.75;
		case LunarPhase.LAST_QUARTER:
			return 0.5;
		case LunarPhase.WANING_CRESCENT:
			return 0.25;
		default:
			return 0;
	}
};
