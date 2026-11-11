import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { getDb } from '$lib/server/db';
import { sql } from 'drizzle-orm';

/** Health probe untuk platform deploy: 200 selama DB responsif, 503 bila tidak. */
export const GET: RequestHandler = async () => {
	try {
		const db = getDb();
		await db.execute(sql`select 1`);
		return json({ status: 'ok' }, { headers: { 'cache-control': 'no-store' } });
	} catch {
		return json(
			{ status: 'unavailable', component: 'database' },
			{ status: 503, headers: { 'cache-control': 'no-store' } }
		);
	}
};
