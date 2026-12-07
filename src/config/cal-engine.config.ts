import { AxiosRequestConfig } from 'axios';

/**
 * Request options for calls to the Calculation Engine, which rejects any
 * request without a valid `api-key` header (one of its API_KEY_1 / API_KEY_2).
 * CAL_ENGINE_API_KEY holds that key; when it is unset (e.g. a local engine
 * without keys) no header is sent.
 */
export function calEngineRequestConfig(): AxiosRequestConfig {
  const apiKey = process.env.CAL_ENGINE_API_KEY;
  return apiKey ? { headers: { 'api-key': apiKey } } : {};
}
