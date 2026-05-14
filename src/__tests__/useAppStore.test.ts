/**
 * src/__tests__/useAppStore.test.ts
 * Tests del store con Zustand
 */

import { describe, it, expect, beforeEach } from 'vitest';
import { useAppStore } from '../store/useAppStore';

describe('useAppStore', () => {
  beforeEach(() => {
    useAppStore.setState({
      user: null,
      isDemo: false,
      hasSeenOnboarding: false,
      appointment: null,
      token: null,
      isLoading: false,
      error: null,
    });
  });

  it('should initialize with default values', () => {
    const state = useAppStore.getState();
    expect(state.user).toBeNull();
    expect(state.isDemo).toBe(false);
    expect(state.isLoading).toBe(false);
  });

  it('should set user correctly', () => {
    const mockUser = {
      id: '1',
      name: 'Test User',
      email: 'test@example.com',
      phone: '1234567890',
      docType: 'CC',
      docNum: '123456',
    };

    useAppStore.getState().setUser(mockUser);
    const state = useAppStore.getState();

    expect(state.user).toEqual(mockUser);
    expect(state.isDemo).toBe(false);
  });

  it('should activate demo mode', () => {
    useAppStore.getState().setDemo();
    const state = useAppStore.getState();

    expect(state.isDemo).toBe(true);
    expect(state.user?.id).toBe('demo');
    expect(state.user?.name).toBe('Usuario Demo');
  });

  it('should logout correctly', () => {
    const mockUser = {
      id: '1',
      name: 'Test',
      email: 'test@example.com',
      phone: '1234567890',
      docType: 'CC',
      docNum: '123456',
    };

    useAppStore.setState({ user: mockUser, token: 'test-token' });
    useAppStore.getState().logout();
    const state = useAppStore.getState();

    expect(state.user).toBeNull();
    expect(state.token).toBeNull();
    expect(state.isDemo).toBe(false);
  });

  it('should set and clear errors', () => {
    useAppStore.getState().setError('Test error');
    expect(useAppStore.getState().error).toBe('Test error');

    useAppStore.getState().clearError();
    expect(useAppStore.getState().error).toBeNull();
  });
});
