import { logFatalAndExit } from './fatal-error';

describe('logFatalAndExit', () => {
  afterEach(() => jest.restoreAllMocks());

  function run(error: unknown): string {
    const stderr: string[] = [];
    jest.spyOn(process.stderr, 'write').mockImplementation((chunk: any) => {
      stderr.push(String(chunk));
      return true;
    });
    const exit = jest
      .spyOn(process, 'exit')
      .mockImplementation((() => undefined) as never);
    logFatalAndExit(error);
    expect(exit).toHaveBeenCalledWith(1);
    expect(stderr).toHaveLength(1);
    return stderr[0];
  }

  it('logs a failed HTTP call without its headers or bodies, and exits 1', () => {
    const error: any = new Error('Request failed with status code 500');
    error.name = 'AxiosError';
    error.isAxiosError = true;
    error.config = {
      method: 'get',
      url: 'https://engine.example/applicability',
      headers: { 'api-key': 'service-key-value' },
    };
    error.response = { status: 500, data: 'upstream body' };

    const line = run(error);
    expect(line).not.toContain('service-key-value');
    expect(line).not.toContain('upstream body');
    expect(JSON.parse(line)).toMatchObject({
      severity: 'CRITICAL',
      message:
        'Uncaught error, exiting: AxiosError: Request failed with status code 500',
      error: {
        request: { method: 'GET', url: 'https://engine.example/applicability' },
        responseStatus: 500,
      },
    });
  });

  it('handles a rejection that is not an Error', () => {
    expect(JSON.parse(run('boom')).message).toBe(
      'Uncaught error, exiting: Error: boom',
    );
  });
});
