import { createClient } from '@libsql/client';
import { randomUUID } from 'node:crypto';
import { hashPassword } from 'better-auth/crypto';

const url = process.env.DATABASE_URL;

if (!url) {
	throw new Error('DATABASE_URL must be set.');
}

const client = createClient({
	url,
	...(process.env.DATABASE_AUTH_TOKEN
		? { authToken: process.env.DATABASE_AUTH_TOKEN }
		: {})
});

const users = [
	{
		id: 'seed-user-carmen',
		name: 'Carmen',
		email: 'carmen@muni.cz',
		password: 'carmen'
	},
	{
		id: 'seed-user-elias',
		name: 'Elias',
		email: 'elias@muni.cz',
		password: 'elias'
	},
	{
		id: 'seed-user-marina',
		name: 'Marina',
		email: 'marina@muni.cz',
		password: 'marina'
	}
];

const plans = [
	{
		id: 'seed-plan-1',
		title: 'Brno coffee meetup',
		description: 'Coffee and a catch-up.',
		location: 'Café Mitte, Brno',
		visibility: 'public',
		shareToken: null,
		ownerEmail: 'carmen@muni.cz',
		participantEmails: ['carmen@muni.cz', 'elias@muni.cz'],
		activities: [
			{ title: 'Order coffee', minutesAfterStart: 0 },
			{ title: 'Catch up', minutesAfterStart: 30 },
			{ title: 'Take a group photo', minutesAfterStart: 75 }
		],
		startsAt: new Date('2026-12-09T09:00:00Z')
	},
	{
		id: 'seed-plan-2',
		title: 'Sunday walk',
		description: 'A relaxed walk through the city.',
		location: 'Lužánky Park, Brno',
		visibility: 'public',
		shareToken: null,
		ownerEmail: 'elias@muni.cz',
		participantEmails: ['elias@muni.cz', 'marina@muni.cz'],
		activities: [
			{ title: 'Meet at the park entrance', minutesAfterStart: 0 },
			{ title: 'Walk through the rose garden', minutesAfterStart: 30 },
			{ title: 'Take a picnic break', minutesAfterStart: 75 },
			{ title: 'Explore the duck pond', minutesAfterStart: 120 },
			{ title: 'Finish by the main gate', minutesAfterStart: 165 }
		],
		startsAt: new Date('2026-12-13T09:00:00Z')
	},
	{
		id: 'seed-plan-3',
		title: 'Dinner with friends',
		description: 'Dinner and board games.',
		location: 'Brno',
		visibility: 'private',
		shareToken: randomUUID().slice(0, 8).toUpperCase(),
		ownerEmail: 'marina@muni.cz',
		participantEmails: ['marina@muni.cz', 'carmen@muni.cz', 'elias@muni.cz'],
		activities: [
			{ title: 'Set the table', minutesAfterStart: 0 },
			{ title: 'Have dinner', minutesAfterStart: 30 },
			{ title: 'Play a board game', minutesAfterStart: 90 },
			{ title: 'Serve dessert', minutesAfterStart: 180 }
		],
		startsAt: new Date('2026-12-10T17:00:00Z')
	},
	{
		id: 'seed-plan-4',
		title: 'Study session',
		description: 'Work on our project together.',
		location: 'Masaryk University',
		visibility: 'private',
		shareToken: randomUUID().slice(0, 8).toUpperCase(),
		ownerEmail: 'carmen@muni.cz',
		participantEmails: ['carmen@muni.cz', 'marina@muni.cz'],
		activities: [
			{ title: 'Set study goals', minutesAfterStart: 0 },
			{ title: 'Review requirements', minutesAfterStart: 30 },
			{ title: 'Take a break', minutesAfterStart: 90 },
			{ title: 'Work on the prototype', minutesAfterStart: 120 },
			{ title: 'Review progress', minutesAfterStart: 210 },
			{ title: 'Plan next steps', minutesAfterStart: 270 }
		],
		startsAt: new Date('2026-12-12T12:00:00Z')
	},
	{
		id: 'seed-plan-5',
		title: 'Weekend trip planning',
		description: 'Plan our next weekend away.',
		location: 'Online',
		visibility: 'private',
		shareToken: randomUUID().slice(0, 8).toUpperCase(),
		ownerEmail: 'elias@muni.cz',
		participantEmails: ['elias@muni.cz', 'carmen@muni.cz', 'marina@muni.cz'],
		activities: [
			{ title: 'Choose destinations', minutesAfterStart: 0 },
			{ title: 'Compare travel options', minutesAfterStart: 30 },
			{ title: 'Take a break', minutesAfterStart: 75 },
			{ title: 'Review accommodation', minutesAfterStart: 105 },
			{ title: 'Plan the daily itinerary', minutesAfterStart: 165 },
			{ title: 'Estimate the shared budget', minutesAfterStart: 225 },
			{ title: 'Confirm next steps', minutesAfterStart: 285 }
		],
		startsAt: new Date('2026-12-14T18:00:00Z')
	}
];
// Extra public plans so the dashboard pagination can be tested
const extraPlans = [
	['Board game night', 'Fléda, Brno', 'elias@muni.cz', '2026-12-16T18:00:00Z'],
	['Climbing session', 'Hudy Wall, Brno', 'marina@muni.cz', '2026-12-17T16:00:00Z'],
	['Christmas market', 'Náměstí Svobody, Brno', 'elias@muni.cz', '2026-12-18T17:00:00Z'],
	['Ice skating', 'Kraví hora, Brno', 'marina@muni.cz', '2026-12-20T15:00:00Z'],
	['Movie marathon', 'Kino Art, Brno', 'elias@muni.cz', '2027-01-09T14:00:00Z'],
	['Day trip to Vienna', 'Vienna, Austria', 'marina@muni.cz', '2027-01-16T07:00:00Z']
].map(([title, location, ownerEmail, startsAt], i) => ({
	id: `seed-plan-extra-${i + 1}`,
	title,
	description: `${title} with friends.`,
	location,
	visibility: 'public',
	shareToken: null,
	ownerEmail,
	participantEmails: [ownerEmail],
	activities: [],
	startsAt: new Date(startsAt)
}));
plans.push(...extraPlans);

try {
	for (const user of users) {
		await client.execute({
			sql: `INSERT OR IGNORE INTO user (id, name, email)
                VALUES (?, ?, ?)`,
			args: [user.id, user.name, user.email]
		});
	}

	const result = await client.execute({
		sql: 'SELECT id, email FROM user WHERE email IN (?, ?, ?)',
		args: users.map(user => user.email)
	});

	const userIds = new Map(
		result.rows.map(row => [String(row.email), String(row.id)])
	);

	for (const user of users) {
		if (!userIds.has(user.email)) {
			throw new Error(`Could not find seeded user: ${user.email}`);
		}
	}

	for (const user of users) {
		const userId = userIds.get(user.email);
		const passwordHash = await hashPassword(user.password);
		const accountResult = await client.execute({
			sql: `SELECT id FROM account
                WHERE user_id = ? AND provider_id = 'credential'
                LIMIT 1`,
			args: [userId]
		});

		if (accountResult.rows.length > 0) {
			await client.execute({
				sql: 'UPDATE account SET password = ?, updated_at = ? WHERE id = ?',
				args: [passwordHash, Date.now(), String(accountResult.rows[0].id)]
			});
		} else {
			await client.execute({
				sql: `INSERT INTO account
                    (id, account_id, provider_id, user_id, password, updated_at)
                    VALUES (?, ?, 'credential', ?, ?, ?)`,
				args: [randomUUID(), userId, userId, passwordHash, Date.now()]
			});
		}
	}

	const hour = 60 * 60 * 1000;
	const minute = 60 * 1000;

	for (const plan of plans) {
		const startsAt = plan.startsAt.getTime();
		const duration = Math.max(
			2 * hour,
			...plan.activities.map(
				activity => (activity.minutesAfterStart + 60) * minute
			)
		);

		await client.execute({
			sql: `INSERT OR IGNORE INTO plan
                (id, title, description, starts_at, ends_at, location, visibility, owner_id, share_token)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
			args: [
				plan.id,
				plan.title,
				plan.description,
				startsAt,
				startsAt + duration,
				plan.location,
				plan.visibility,
				userIds.get(plan.ownerEmail),
				plan.shareToken
			]
		});

		if (plan.visibility === 'private') {
			await client.execute({
				sql: `UPDATE plan
                    SET share_token = ?
                    WHERE id = ? AND visibility = 'private' AND share_token IS NULL`,
				args: [plan.shareToken, plan.id]
			});
		}

		const savedPlan = await client.execute({
			sql: 'SELECT starts_at FROM plan WHERE id = ?',
			args: [plan.id]
		});

		if (savedPlan.rows.length !== 1) {
			throw new Error(`Could not find seeded plan: ${plan.id}`);
		}

		const planStartsAt = Number(savedPlan.rows[0].starts_at);
		const requiredEndsAt = planStartsAt + duration;

		await client.execute({
			sql: 'UPDATE plan SET ends_at = ? WHERE id = ? AND ends_at < ?',
			args: [requiredEndsAt, plan.id, requiredEndsAt]
		});

		for (const email of plan.participantEmails) {
			await client.execute({
				sql: `INSERT OR IGNORE INTO participant (user_id, plan_id)
                    VALUES (?, ?)`,
				args: [userIds.get(email), plan.id]
			});
		}

		for (const [index, activity] of plan.activities.entries()) {
			await client.execute({
				sql: `INSERT OR IGNORE INTO activity (id, plan_id, title, starts_at)
                    VALUES (?, ?, ?, ?)`,
				args: [
					`seed-activity-${plan.id}-${index + 1}`,
					plan.id,
					activity.title,
					planStartsAt + activity.minutesAfterStart * minute
				]
			});
		}
	}

	console.log(
		'Seeded 3 users, 5 plans, plan participants, activities, and test passwords.'
	);
} finally {
	client.close();
}
