import { describe, it, expect } from '@jest/globals';
import {
  speechEngineUpstreamAuthConfig,
  speechEngineUpstreamAuthConfigRequest,
  speechEngineUpstreamAuthConfigResponse,
} from '../../../../src/api/types/SpeechEngineUpstreamAuthConfig';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SpeechEngineUpstreamAuthConfig', () => {
  it('round-trips fully populated', () => {
    const value = {
      issuer: 'test-value',
      keys: [{ kid: 'test-value', kty: 'AKP', alg: 'ML-DSA-44', use: 'sig', pub: 'test-value' }],
    } as never;
    const wire = speechEngineUpstreamAuthConfigRequest.jsonOrThrow(value);
    const roundTripped = speechEngineUpstreamAuthConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit issuer', () => {
    const value = {
      keys: [{ kid: 'test-value', kty: 'AKP', alg: 'ML-DSA-44', use: 'sig', pub: 'test-value' }],
    } as never;
    const wire = speechEngineUpstreamAuthConfigRequest.jsonOrThrow(value);
    const roundTripped = speechEngineUpstreamAuthConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit keys', () => {
    const value = { issuer: 'test-value' } as never;
    const wire = speechEngineUpstreamAuthConfigRequest.jsonOrThrow(value);
    const roundTripped = speechEngineUpstreamAuthConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
