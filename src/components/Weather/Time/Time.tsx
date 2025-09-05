import React, { useMemo } from 'react';
import styles from './Time.module.scss';

// Define the component's props interface for type safety.
// The isoString prop is a string, as dates from APIs are typically strings.
interface FormattedDateProps {
	isoString: string;
}

const FormattedDate: React.FC<FormattedDateProps> = ({ isoString }) => {
	// Use useMemo to prevent re-calculating the formatted date and time on every render
	// unless the isoString prop has changed.
	const { time, day, month, dayOfMonth, year } = useMemo(() => {
		// Create a new Date object from the ISO string.
		const date = new Date(isoString);
		const userTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
		const dayOfMonth = date.getDate();
		const year = date.getFullYear();

		// Use toLocaleString for a robust, locale-sensitive format.
		// The options argument specifies the components to be included in the output.
		// Use 'en-US' and 'UTC' to standardize the formatting.
		const timeOptions: Intl.DateTimeFormatOptions = {
			hour: '2-digit',
			minute: '2-digit',
			timeZone: userTimeZone,
		};
		const dayOptions: Intl.DateTimeFormatOptions = {
			weekday: 'long',
			timeZone: userTimeZone,
		};
		const monthOptions: Intl.DateTimeFormatOptions = {
			month: 'long',
			timeZone: userTimeZone,
		};

		const timeString = date.toLocaleTimeString('en-US', timeOptions);
		const dayString = date.toLocaleDateString('en-US', dayOptions);
		const monthString = date.toLocaleDateString('en-US', monthOptions);

		return {
			time: timeString,
			day: dayString,
			dayOfMonth: dayOfMonth,
			month: monthString,
			year: year,
		};
	}, [isoString]);

	return (
		<div className={styles.timeContainer}>
			<div className={styles.time}>{time}</div>
			<div>{`${day}, ${month} ${dayOfMonth}, ${year}`}</div>
		</div>
	);
};

export default FormattedDate;
