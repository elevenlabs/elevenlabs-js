import { describe, it, expect } from '@jest/globals';
import {
  songSourceContext,
  songSourceContextRequest,
  songSourceContextResponse,
} from '../../../../src/api/types/SongSourceContext';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SongSourceContext', () => {
  it('round-trips fully populated', () => {
    const value = {
      songId: 'test-value',
      chatId: 'test-value',
      title: 'test-value',
      description: 'test-value',
      genres: ['test-value'],
      languages: ['test-value'],
      isExplicit: true,
      bpm: 1,
      generationSettings: { key: {} },
    } as never;
    const wire = songSourceContextRequest.jsonOrThrow(value);
    const roundTripped = songSourceContextResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit chatId', () => {
    const value = {
      songId: 'test-value',
      title: 'test-value',
      description: 'test-value',
      genres: ['test-value'],
      languages: ['test-value'],
      isExplicit: true,
      bpm: 1,
      generationSettings: { key: {} },
    } as never;
    const wire = songSourceContextRequest.jsonOrThrow(value);
    const roundTripped = songSourceContextResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit title', () => {
    const value = {
      songId: 'test-value',
      chatId: 'test-value',
      description: 'test-value',
      genres: ['test-value'],
      languages: ['test-value'],
      isExplicit: true,
      bpm: 1,
      generationSettings: { key: {} },
    } as never;
    const wire = songSourceContextRequest.jsonOrThrow(value);
    const roundTripped = songSourceContextResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit description', () => {
    const value = {
      songId: 'test-value',
      chatId: 'test-value',
      title: 'test-value',
      genres: ['test-value'],
      languages: ['test-value'],
      isExplicit: true,
      bpm: 1,
      generationSettings: { key: {} },
    } as never;
    const wire = songSourceContextRequest.jsonOrThrow(value);
    const roundTripped = songSourceContextResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit genres', () => {
    const value = {
      songId: 'test-value',
      chatId: 'test-value',
      title: 'test-value',
      description: 'test-value',
      languages: ['test-value'],
      isExplicit: true,
      bpm: 1,
      generationSettings: { key: {} },
    } as never;
    const wire = songSourceContextRequest.jsonOrThrow(value);
    const roundTripped = songSourceContextResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit languages', () => {
    const value = {
      songId: 'test-value',
      chatId: 'test-value',
      title: 'test-value',
      description: 'test-value',
      genres: ['test-value'],
      isExplicit: true,
      bpm: 1,
      generationSettings: { key: {} },
    } as never;
    const wire = songSourceContextRequest.jsonOrThrow(value);
    const roundTripped = songSourceContextResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit isExplicit', () => {
    const value = {
      songId: 'test-value',
      chatId: 'test-value',
      title: 'test-value',
      description: 'test-value',
      genres: ['test-value'],
      languages: ['test-value'],
      bpm: 1,
      generationSettings: { key: {} },
    } as never;
    const wire = songSourceContextRequest.jsonOrThrow(value);
    const roundTripped = songSourceContextResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit bpm', () => {
    const value = {
      songId: 'test-value',
      chatId: 'test-value',
      title: 'test-value',
      description: 'test-value',
      genres: ['test-value'],
      languages: ['test-value'],
      isExplicit: true,
      generationSettings: { key: {} },
    } as never;
    const wire = songSourceContextRequest.jsonOrThrow(value);
    const roundTripped = songSourceContextResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit generationSettings', () => {
    const value = {
      songId: 'test-value',
      chatId: 'test-value',
      title: 'test-value',
      description: 'test-value',
      genres: ['test-value'],
      languages: ['test-value'],
      isExplicit: true,
      bpm: 1,
    } as never;
    const wire = songSourceContextRequest.jsonOrThrow(value);
    const roundTripped = songSourceContextResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string songId', () => {
    const value = {
      songId: 42,
      chatId: 'test-value',
      title: 'test-value',
      description: 'test-value',
      genres: ['test-value'],
      languages: ['test-value'],
      isExplicit: true,
      bpm: 1,
      generationSettings: { key: {} },
    } as unknown;
    expect(() => songSourceContextRequest.jsonOrThrow(value)).toThrow();
  });
});
