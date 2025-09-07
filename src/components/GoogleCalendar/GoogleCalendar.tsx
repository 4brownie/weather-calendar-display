import React from 'react';
import { startOfMonth, endOfMonth, format, addDays, getDay } from 'date-fns';
import styles from './GoogleCalendar.module.scss';

type Event = { title: string };
type CalendarEvents = Record<string, Event[]>;

const mockEvents: CalendarEvents = {
	// '2025-09-05': [{ title: 'Team Mtg' }, { title: 'Lunch w/ Alex' }],
	// '2025-09-06': [{ title: 'Project Review' }],
	// '2025-09-07': [{ title: 'Doctor Appt' }],
};

const GoogleCalendar: React.FC = () => {
	const today = new Date();
	const tomorrow = addDays(today, 1);

	const monthStart = startOfMonth(today);
	const monthEnd = endOfMonth(today);
	const daysInMonth: Date[] = [];
	const current = new Date(monthStart);

	while (current <= monthEnd) {
		daysInMonth.push(new Date(current));
		current.setDate(current.getDate() + 1);
	}

	const todayKey = format(today, 'yyyy-MM-dd');
	const tomorrowKey = format(tomorrow, 'yyyy-MM-dd');

	const todayEvents = mockEvents[todayKey] || [];
	const tomorrowEvents = mockEvents[tomorrowKey] || [];

	// Calculate empty cells before the first day of the month
	const firstWeekday = getDay(monthStart); // 0=Sunday, 1=Monday, ..., 6=Saturday
	const emptyCells = Array.from({ length: firstWeekday }, (_, idx) => (
		<div key={`empty-${idx}`} className={styles.emptyCell} />
	));

	return (
		<div className={styles.calendarContainer}>
			<div className={styles.calendarBox}>
				<div className={styles.weekDays}>
					{['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
						<div key={day} className={styles.weekDay}>
							{day}
						</div>
					))}
				</div>
				<div className={styles.daysGrid}>
					{emptyCells}

					{daysInMonth.map((day) => {
						const key = format(day, 'yyyy-MM-dd');
						const events = mockEvents[key] || [];

						// If it’s the first day of the month, show 3-letter month abbreviation
						const isFirstDay = day.getDate() === 1;
						const displayText = isFirstDay
							? format(day, 'MMM')
							: format(day, 'd');

						return (
							<div
								key={key}
								className={`${styles.dayCell} ${
									key === todayKey ? styles.today : ''
								}`}
							>
								<div className={styles.dayNumber}>{displayText}</div>
								<div className={styles.eventsContainer}>
									{events.slice(0, 3).map((event, idx) => (
										<div key={idx} className={styles.eventItem}>
											{event.title}
										</div>
									))}
									{events.length > 3 && (
										<div className={styles.moreEvents}>
											+{events.length - 3}
										</div>
									)}
								</div>
							</div>
						);
					})}
				</div>
			</div>

			{/* Vertical Divider */}
			<div className={styles.divider} />

			{/* Events 30% */}
			<div className={styles.eventsBox}>
				<h3 className={styles.eventsTitle}>Today&apos;s Events</h3>
				{todayEvents.length > 0 ? (
					<ul>
						{todayEvents.map((event, idx) => (
							<li key={idx}>{event.title}</li>
						))}
					</ul>
				) : (
					<p>No events today</p>
				)}

				<h3 className={styles.eventsTitle}>Tomorrow&apos;s Events</h3>
				{tomorrowEvents.length > 0 ? (
					<ul>
						{tomorrowEvents.map((event, idx) => (
							<li key={idx}>{event.title}</li>
						))}
					</ul>
				) : (
					<p>No events tomorrow</p>
				)}
			</div>
		</div>
	);
};

export default GoogleCalendar;
