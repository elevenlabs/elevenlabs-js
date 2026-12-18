import { describe, it, expect } from '@jest/globals';
import {
  musicExploreSongSourceContext,
  musicExploreSongSourceContextRequest,
  musicExploreSongSourceContextResponse,
} from '../../../../src/api/types/MusicExploreSongSourceContext';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('MusicExploreSongSourceContext', () => {
  it('round-trips fully populated', () => {
    const value = {
      musicExploreSongId: 'test-value',
      title: 'test-value',
      description: 'test-value',
      bpm: 1,
      vocals: 'test-value',
      lyrics: 'test-value',
    } as never;
    const wire = musicExploreSongSourceContextRequest.jsonOrThrow(value);
    const roundTripped = musicExploreSongSourceContextResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit title', () => {
    const value = {
      musicExploreSongId: 'test-value',
      description: 'test-value',
      bpm: 1,
      vocals: 'test-value',
      lyrics: 'test-value',
    } as never;
    const wire = musicExploreSongSourceContextRequest.jsonOrThrow(value);
    const roundTripped = musicExploreSongSourceContextResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit description', () => {
    const value = {
      musicExploreSongId: 'test-value',
      title: 'test-value',
      bpm: 1,
      vocals: 'test-value',
      lyrics: 'test-value',
    } as never;
    const wire = musicExploreSongSourceContextRequest.jsonOrThrow(value);
    const roundTripped = musicExploreSongSourceContextResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit bpm', () => {
    const value = {
      musicExploreSongId: 'test-value',
      title: 'test-value',
      description: 'test-value',
      vocals: 'test-value',
      lyrics: 'test-value',
    } as never;
    const wire = musicExploreSongSourceContextRequest.jsonOrThrow(value);
    const roundTripped = musicExploreSongSourceContextResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit vocals', () => {
    const value = {
      musicExploreSongId: 'test-value',
      title: 'test-value',
      description: 'test-value',
      bpm: 1,
      lyrics: 'test-value',
    } as never;
    const wire = musicExploreSongSourceContextRequest.jsonOrThrow(value);
    const roundTripped = musicExploreSongSourceContextResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit lyrics', () => {
    const value = {
      musicExploreSongId: 'test-value',
      title: 'test-value',
      description: 'test-value',
      bpm: 1,
      vocals: 'test-value',
    } as never;
    const wire = musicExploreSongSourceContextRequest.jsonOrThrow(value);
    const roundTripped = musicExploreSongSourceContextResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string musicExploreSongId', () => {
    const value = {
      musicExploreSongId: 42,
      title: 'test-value',
      description: 'test-value',
      bpm: 1,
      vocals: 'test-value',
      lyrics: 'test-value',
    } as unknown;
    expect(() => musicExploreSongSourceContextRequest.jsonOrThrow(value)).toThrow();
  });
});
