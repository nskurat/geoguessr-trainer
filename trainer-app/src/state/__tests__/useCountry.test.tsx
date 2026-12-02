import { renderHook, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { Country } from '../../types/geo';
import { useCountry } from '../useCountry';

const fake = { id: 'atlantis' } as Country;
const countries = [
  { id: 'atlantis', name: { en: 'Atlantis', be: 'Атлантыда', ru: 'Атлантида' }, flag: '', load: () => Promise.resolve(fake) },
  { id: 'mu', name: { en: 'Mu', be: 'Му', ru: 'Му' }, flag: '', load: () => Promise.reject(new Error('offline')) },
];

describe('useCountry', () => {
  it('loads the country lazily', async () => {
    const { result } = renderHook(() => useCountry('atlantis', countries));
    expect(result.current.country).toBeNull();
    await waitFor(() => expect(result.current.country).toBe(fake));
  });

  it('reports a failed load and an unknown id', async () => {
    const failed = renderHook(() => useCountry('mu', countries));
    await waitFor(() => expect(failed.result.current.error).toBeInstanceOf(Error));
    const unknown = renderHook(() => useCountry('lemuria', countries));
    await waitFor(() => expect(unknown.result.current.error).toBeInstanceOf(Error));
  });
});
