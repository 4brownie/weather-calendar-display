// src/components/Weather/utils/moonUtils.ts
import { LunarPhase, Moon } from 'lunarphase-js';

/**
 * Calculates the Moon phase for a given date using lunarphase-js.
 * @param date - The date to calculate the Moon phase for.
 * @returns The LunarPhase enum value (e.g., NEW, WAXING_CRESCENT, FULL).
 */
export const getMoonPhase = (date: Date): LunarPhase => {
	const phase = Moon.lunarPhase(date);
	return phase;
};

// Export LunarPhase enum for use in other components
export { LunarPhase };
