import {
  httpClient,
  HttpMethod,
  HttpRequest,
} from '@activepieces/pieces-common';
import { HEVY_API_BASE_URL } from './constants';

interface HevyClientConfig {
  apiKey: string;
}

function buildHeaders(apiKey: string): Record<string, string> {
  return {
    'api-key': apiKey,
    'Content-Type': 'application/json',
  };
}

export async function hevyApiCall<T>(
  config: HevyClientConfig,
  method: HttpMethod,
  path: string,
  body?: unknown,
  queryParams?: Record<string, string>,
): Promise<T> {
  const request: HttpRequest = {
    method,
    url: `${HEVY_API_BASE_URL}${path}`,
    headers: buildHeaders(config.apiKey),
    body,
    queryParams,
  };
  const response = await httpClient.sendRequest<T>(request);
  return response.body;
}

export async function hevyPaginatedApiCall<T>(
  config: HevyClientConfig,
  path: string,
  dataKey: string,
  queryParams?: Record<string, string>,
): Promise<T[]> {
  const allItems: T[] = [];
  let page = 1;
  let pageCount = 1;

  do {
    const response = await hevyApiCall<Record<string, unknown>>(
      config,
      HttpMethod.GET,
      path,
      undefined,
      { ...queryParams, page: String(page), page_size: String(queryParams?.['page_size'] ?? '100') },
    );
    const items = response[dataKey] as T[];
    allItems.push(...items);
    pageCount = response['page_count'] as number;
    page++;
  } while (page <= pageCount);

  return allItems;
}
