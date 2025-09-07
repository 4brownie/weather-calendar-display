export const getLocalDateString = (): string => {
	const today = new Date(); // Host computer local time
	console.log('today: ', today);

	const year = today.getFullYear();
	const month = String(today.getMonth() + 1).padStart(2, '0'); // 0-indexed
	const day = String(today.getDate()).padStart(2, '0');

	return `${year}-${month}-${day}`; // YYYY-MM-DD
};
