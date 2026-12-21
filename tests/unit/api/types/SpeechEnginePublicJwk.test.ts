import { describe, it, expect } from '@jest/globals';
import {
  speechEnginePublicJwk,
  speechEnginePublicJwkRequest,
  speechEnginePublicJwkResponse,
} from '../../../../src/api/types/SpeechEnginePublicJwk';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SpeechEnginePublicJwk', () => {
  it('round-trips fully populated', () => {
    const value = {
      kid: 'test-value',
      kty: 'AKP',
      alg: 'ML-DSA-44',
      use: 'sig',
      pub: 'test-value',
    } as never;
    const wire = speechEnginePublicJwkRequest.jsonOrThrow(value);
    const roundTripped = speechEnginePublicJwkResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit kty', () => {
    const value = { kid: 'test-value', alg: 'ML-DSA-44', use: 'sig', pub: 'test-value' } as never;
    const wire = speechEnginePublicJwkRequest.jsonOrThrow(value);
    const roundTripped = speechEnginePublicJwkResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit alg', () => {
    const value = { kid: 'test-value', kty: 'AKP', use: 'sig', pub: 'test-value' } as never;
    const wire = speechEnginePublicJwkRequest.jsonOrThrow(value);
    const roundTripped = speechEnginePublicJwkResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit use', () => {
    const value = { kid: 'test-value', kty: 'AKP', alg: 'ML-DSA-44', pub: 'test-value' } as never;
    const wire = speechEnginePublicJwkRequest.jsonOrThrow(value);
    const roundTripped = speechEnginePublicJwkResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string kid', () => {
    const value = {
      kid: 42,
      kty: 'AKP',
      alg: 'ML-DSA-44',
      use: 'sig',
      pub: 'test-value',
    } as unknown;
    expect(() => speechEnginePublicJwkRequest.jsonOrThrow(value)).toThrow();
  });
});
