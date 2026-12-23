import {
  describeError,
  logStructured,
  REPORTED_ERROR_EVENT_TYPE,
  stackOf,
} from './structured-log';

/**
 * Logs an error nothing caught, then exits as Node would have.
 *
 * Node's own crash output prints the whole error object, request config included.
 * This writes one structured line with only the fields describeError() allows.
 */
export function logFatalAndExit(error: unknown): void {
  const { name, message } = describeError(error);
  logStructured(
    'CRITICAL',
    `Uncaught error, exiting: ${name ?? 'Error'}: ${message ?? ''}`,
    {
      '@type': REPORTED_ERROR_EVENT_TYPE,
      component: 'process',
      stack_trace: stackOf(error),
      error: describeError(error),
    },
  );
  process.exit(1);
}

/** An unhandled promise rejection reaches this handler too: Node raises it as an uncaught exception. */
export function installFatalErrorLogging(): void {
  process.on('uncaughtException', logFatalAndExit);
}
