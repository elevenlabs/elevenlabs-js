import { describe, it, expect } from '@jest/globals';
import {
  agentQueueingConfig,
  agentQueueingConfigRequest,
  agentQueueingConfigResponse,
} from '../../../../src/api/types/AgentQueueingConfig';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AgentQueueingConfig', () => {
  it('round-trips fully populated', () => {
    const value = {
      enabled: true,
      waitTimeoutSeconds: 1800,
      holdAudio: {
        audioPath: 'test-value',
        audioUrl: 'test-value',
        originalFilename: 'test-value',
        durationSecs: 1,
        sizeBytes: 1,
      },
    } as never;
    const wire = agentQueueingConfigRequest.jsonOrThrow(value);
    const roundTripped = agentQueueingConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit enabled', () => {
    const value = {
      waitTimeoutSeconds: 1800,
      holdAudio: {
        audioPath: 'test-value',
        audioUrl: 'test-value',
        originalFilename: 'test-value',
        durationSecs: 1,
        sizeBytes: 1,
      },
    } as never;
    const wire = agentQueueingConfigRequest.jsonOrThrow(value);
    const roundTripped = agentQueueingConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit waitTimeoutSeconds', () => {
    const value = {
      enabled: true,
      holdAudio: {
        audioPath: 'test-value',
        audioUrl: 'test-value',
        originalFilename: 'test-value',
        durationSecs: 1,
        sizeBytes: 1,
      },
    } as never;
    const wire = agentQueueingConfigRequest.jsonOrThrow(value);
    const roundTripped = agentQueueingConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit holdAudio', () => {
    const value = { enabled: true, waitTimeoutSeconds: 1800 } as never;
    const wire = agentQueueingConfigRequest.jsonOrThrow(value);
    const roundTripped = agentQueueingConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
