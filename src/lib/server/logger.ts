/**
 * Logger server satu-baris JSON agar mudah dipindai di log platform
 * (Fly/Railway/CloudWatch) tanpa butuh dependency pino/winston.
 * Pemakaian: logError('home', err); logInfo('socket', 'join', { room });
 */

type Meta = Record<string, unknown>;

function emit(level: 'info' | 'warn' | 'error', scope: string, message: string, meta?: Meta) {
	const entry = {
		ts: new Date().toISOString(),
		level,
		scope,
		message,
		...(meta ?? {})
	};
	const line = JSON.stringify(entry);
	if (level === 'error') console.error(line);
	else if (level === 'warn') console.warn(line);
	else console.log(line);
}

export function logInfo(scope: string, message: string, meta?: Meta) {
	emit('info', scope, message, meta);
}

export function logWarn(scope: string, message: string, meta?: Meta) {
	emit('warn', scope, message, meta);
}

export function logError(scope: string, message: string, err?: unknown, meta?: Meta) {
	const error = err instanceof Error ? { name: err.name, message: err.message, stack: err.stack } : { raw: String(err) };
	emit('error', scope, message, { error, ...meta });
}
