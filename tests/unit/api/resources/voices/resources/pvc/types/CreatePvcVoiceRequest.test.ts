import { describe, it, expect } from '@jest/globals';
import {
  createPvcVoiceRequest,
  createPvcVoiceRequestRequest,
  createPvcVoiceRequestResponse,
} from '../../../../../../../../src/api/resources/voices/resources/pvc/types/CreatePvcVoiceRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CreatePvcVoiceRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      name: 'test-value',
      language: 'test-value',
      description: 'test-value',
      labels: { key: 'test-value' },
    } as never;
    const wire = createPvcVoiceRequestRequest.jsonOrThrow(value);
    const roundTripped = createPvcVoiceRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit description', () => {
    const value = {
      name: 'test-value',
      language: 'test-value',
      labels: { key: 'test-value' },
    } as never;
    const wire = createPvcVoiceRequestRequest.jsonOrThrow(value);
    const roundTripped = createPvcVoiceRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit labels', () => {
    const value = {
      name: 'test-value',
      language: 'test-value',
      description: 'test-value',
    } as never;
    const wire = createPvcVoiceRequestRequest.jsonOrThrow(value);
    const roundTripped = createPvcVoiceRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string name', () => {
    const value = {
      name: 42,
      language: 'test-value',
      description: 'test-value',
      labels: { key: 'test-value' },
    } as unknown;
    expect(() => createPvcVoiceRequestRequest.jsonOrThrow(value)).toThrow();
  });
});
