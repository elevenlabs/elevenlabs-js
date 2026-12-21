import { describe, it, expect } from '@jest/globals';
import {
  flattenedConfigOverrides,
  flattenedConfigOverridesRequest,
  flattenedConfigOverridesResponse,
} from '../../../../src/api/types/FlattenedConfigOverrides';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('FlattenedConfigOverrides', () => {
  it('round-trips fully populated', () => {
    const value = {
      language: 'test-value',
      firstMessage: 'test-value',
      prompt: 'test-value',
      voiceId: 'test-value',
    } as never;
    const wire = flattenedConfigOverridesRequest.jsonOrThrow(value);
    const roundTripped = flattenedConfigOverridesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit language', () => {
    const value = {
      firstMessage: 'test-value',
      prompt: 'test-value',
      voiceId: 'test-value',
    } as never;
    const wire = flattenedConfigOverridesRequest.jsonOrThrow(value);
    const roundTripped = flattenedConfigOverridesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit firstMessage', () => {
    const value = { language: 'test-value', prompt: 'test-value', voiceId: 'test-value' } as never;
    const wire = flattenedConfigOverridesRequest.jsonOrThrow(value);
    const roundTripped = flattenedConfigOverridesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit prompt', () => {
    const value = {
      language: 'test-value',
      firstMessage: 'test-value',
      voiceId: 'test-value',
    } as never;
    const wire = flattenedConfigOverridesRequest.jsonOrThrow(value);
    const roundTripped = flattenedConfigOverridesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit voiceId', () => {
    const value = {
      language: 'test-value',
      firstMessage: 'test-value',
      prompt: 'test-value',
    } as never;
    const wire = flattenedConfigOverridesRequest.jsonOrThrow(value);
    const roundTripped = flattenedConfigOverridesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
