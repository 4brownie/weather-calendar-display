// src/components/Weather/utils/colorUtils.ts
export const calculateLuminance = (hex: string): number => {
	const rgb = parseInt(hex.replace('#', ''), 16);
	const r = (rgb >> 16) & 0xff;
	const g = (rgb >> 8) & 0xff;
	const b = rgb & 0xff;
	const lr =
		r / 255 <= 0.03928
			? r / 255 / 12.92
			: Math.pow((r / 255 + 0.055) / 1.055, 2.4);
	const lg =
		g / 255 <= 0.03928
			? g / 255 / 12.92
			: Math.pow((g / 255 + 0.055) / 1.055, 2.4);
	const lb =
		b / 255 <= 0.03928
			? b / 255 / 12.92
			: Math.pow((b / 255 + 0.055) / 1.055, 2.4);
	return 0.2126 * lr + 0.7152 * lg + 0.0722 * lb;
};

export const darkenColor = (hex: string, factor: number): string => {
	const rgb = parseInt(hex.replace('#', ''), 16);
	const r = Math.max(0, Math.floor(((rgb >> 16) & 0xff) * factor));
	const g = Math.max(0, Math.floor(((rgb >> 8) & 0xff) * factor));
	const b = Math.max(0, Math.floor((rgb & 0xff) * factor));
	return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`;
};
