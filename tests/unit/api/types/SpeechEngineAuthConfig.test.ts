import { describe, it, expect } from '@jest/globals';
import {
  speechEngineAuthConfig,
  speechEngineAuthConfigRequest,
  speechEngineAuthConfigResponse,
} from '../../../../src/api/types/SpeechEngineAuthConfig';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SpeechEngineAuthConfig', () => {
  it('round-trips fully populated', () => {
    const value = { enableAuth: true } as never;
    const wire = speechEngineAuthConfigRequest.jsonOrThrow(value);
    const roundTripped = speechEngineAuthConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit enableAuth', () => {
    const value = {} as never;
    const wire = speechEngineAuthConfigRequest.jsonOrThrow(value);
    const roundTripped = speechEngineAuthConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
