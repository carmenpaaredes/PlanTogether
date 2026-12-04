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
		ownerEmail: 'carmen@muni.cz',
		participantEmails: ['carmen@muni.cz', 'elias@muni.cz'],
		daysFromNow: 2
	},
	{
		id: 'seed-plan-2',
		title: 'Sunday walk',
		description: 'A relaxed walk through the city.',
		location: 'Lužánky Park, Brno',
		visibility: 'public',
		ownerEmail: 'elias@muni.cz',
		participantEmails: ['elias@muni.cz', 'marina@muni.cz'],
		daysFromNow: 4
	},
	{
		id: 'seed-plan-3',
		title: 'Dinner with friends',
		description: 'Dinner and board games.',
		location: 'Brno',
		visibility: 'private',
		ownerEmail: 'marina@muni.cz',
		participantEmails: ['marina@muni.cz', 'carmen@muni.cz', 'elias@muni.cz'],
		daysFromNow: 3
	},
	{
		id: 'seed-plan-4',
		title: 'Study session',
		description: 'Work on our project together.',
		location: 'Masaryk University',
		visibility: 'private',
		ownerEmail: 'carmen@muni.cz',
		participantEmails: ['carmen@muni.cz', 'marina@muni.cz'],
		daysFromNow: 5
	},
	{
		id: 'seed-plan-5',
		title: 'Weekend trip planning',
		description: 'Plan our next weekend away.',
		location: 'Online',
		visibility: 'private',
		ownerEmail: 'elias@muni.cz',
		participantEmails: ['elias@muni.cz', 'carmen@muni.cz', 'marina@muni.cz'],
		daysFromNow: 7
	}
];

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

	const now = Date.now();
	const day = 24 * 60 * 60 * 1000;

	for (const plan of plans) {
		const startsAt = now + plan.daysFromNow * day;

		await client.execute({
			sql: `INSERT OR IGNORE INTO plan
                (id, title, description, starts_at, ends_at, location, visibility, owner_id)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
			args: [
				plan.id,
				plan.title,
				plan.description,
				startsAt,
				startsAt + 2 * 60 * 60 * 1000,
				plan.location,
				plan.visibility,
				userIds.get(plan.ownerEmail)
			]
		});

		for (const email of plan.participantEmails) {
			await client.execute({
				sql: `INSERT OR IGNORE INTO participant (user_id, plan_id)
                    VALUES (?, ?)`,
				args: [userIds.get(email), plan.id]
			});
		}
	}

	console.log(
		'Seeded 3 users, 5 plans, plan participants, and test passwords.'
	);
} finally {
	client.close();
}
