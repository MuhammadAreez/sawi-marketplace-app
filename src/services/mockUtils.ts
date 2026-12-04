const HOUR_MS = 60 * 60 * 1000;

/** The signed-in user in mock mode; owns some mock listings and comments. */
export const MOCK_USER_ID = 'mock-user';

export const mockDelay = (ms = 500) =>
  new Promise<void>(resolve => setTimeout(resolve, ms));

export const hoursAgo = (hours: number) =>
  new Date(Date.now() - hours * HOUR_MS).toISOString();
