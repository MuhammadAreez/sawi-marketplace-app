const loadWithMockApi = (useMockApi: boolean) => {
  jest.resetModules();
  jest.doMock('../config/env', () => ({ USE_MOCK_API: useMockApi }));
  return require('./socialAuthService') as typeof import('./socialAuthService');
};

describe('socialAuthService.getIdToken', () => {
  it('returns a stand-in token in mock builds so the buttons sign in', async () => {
    const { socialAuthService } = loadWithMockApi(true);
    await expect(socialAuthService.getIdToken('google')).resolves.toBe(
      'mock-google-id-token',
    );
  });

  it('explains the option is not ready in real builds without an SDK', async () => {
    const { socialAuthService } = loadWithMockApi(false);
    const attempt = socialAuthService.getIdToken('apple');
    await expect(attempt).rejects.toMatchObject({
      name: 'ApiError',
      code: 'client',
    });
    await expect(attempt).rejects.toThrow(
      "Sign in with Apple isn't available yet",
    );
  });
});

describe('authMockService.signInWithProvider', () => {
  it('signs in straight away, with no email code', async () => {
    jest.resetModules();
    jest.doMock('./mockUtils', () => ({
      ...jest.requireActual('./mockUtils'),
      mockDelay: () => Promise.resolve(),
    }));
    const { authMockService } =
      require('./authMockService') as typeof import('./authMockService');
    const session = await authMockService.signInWithProvider(
      'google',
      'mock-google-id-token',
    );
    expect(session.accessToken).toBeTruthy();
    expect(session.user.email).toContain('@gmail.com');
  });
});
