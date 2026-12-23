import {
  describeError,
  logStructured,
  REPORTED_ERROR_EVENT_TYPE,
  stackOf,
} from './structured-log';

// Node's default crash output prints the whole error object, request config included.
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

export function installFatalErrorLogging(): void {
  process.on('uncaughtException', logFatalAndExit);
}
