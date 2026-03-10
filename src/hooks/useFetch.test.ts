import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { useFetch } from './useFetch';

describe('useFetch', () => {
  const mockData = { id: 1, name: 'Test' };

  beforeEach(() => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() =>
        Promise.resolve({
          ok: true,
          json: () => Promise.resolve(mockData),
        } as Response)
      )
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('returns null initially', () => {
    const { result } = renderHook(() => useFetch('https://api.example.com/data'));
    expect(result.current).toBeNull();
  });

  it('returns data after fetch resolves', async () => {
    const { result } = renderHook(() => useFetch('https://api.example.com/data'));

    await waitFor(() => {
      expect(result.current).toEqual(mockData);
    });
  });

  it('calls fetch with the given url', async () => {
    const url = 'https://api.example.com/users/1';
    renderHook(() => useFetch(url));

    await waitFor(() => {
      expect(fetch).toHaveBeenCalledWith(url);
    });
  });

  it('re-fetches when url changes', async () => {
    const url1 = 'https://api.example.com/one';
    const url2 = 'https://api.example.com/two';
    const { rerender } = renderHook(({ url }) => useFetch(url), {
      initialProps: { url: url1 },
    });

    await waitFor(() => {
      expect(fetch).toHaveBeenCalledWith(url1);
    });

    vi.mocked(fetch).mockClear();
    rerender({ url: url2 });

    await waitFor(() => {
      expect(fetch).toHaveBeenCalledWith(url2);
    });
  });
});
