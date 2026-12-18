import { describe, it, expect } from '@jest/globals';
import {
  agentHoldAudioConfig,
  agentHoldAudioConfigRequest,
  agentHoldAudioConfigResponse,
} from '../../../../src/api/types/AgentHoldAudioConfig';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AgentHoldAudioConfig', () => {
  it('round-trips fully populated', () => {
    const value = {
      audioPath: 'test-value',
      audioUrl: 'test-value',
      originalFilename: 'test-value',
      durationSecs: 1,
      sizeBytes: 1,
    } as never;
    const wire = agentHoldAudioConfigRequest.jsonOrThrow(value);
    const roundTripped = agentHoldAudioConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string audioPath', () => {
    const value = {
      audioPath: 42,
      audioUrl: 'test-value',
      originalFilename: 'test-value',
      durationSecs: 1,
      sizeBytes: 1,
    } as unknown;
    expect(() => agentHoldAudioConfigRequest.jsonOrThrow(value)).toThrow();
  });
});
