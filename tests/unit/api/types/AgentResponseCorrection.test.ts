import { describe, it, expect } from '@jest/globals';
import {
  agentResponseCorrection,
  agentResponseCorrectionRequest,
  agentResponseCorrectionResponse,
} from '../../../../src/api/types/AgentResponseCorrection';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AgentResponseCorrection', () => {
  it('round-trips fully populated', () => {
    const value = {
      agentResponseCorrectionEvent: {
        originalAgentResponse: 'test-value',
        correctedAgentResponse: 'test-value',
        eventId: 1,
        responseId: 'test-value',
      },
      type: 'agent_response_correction',
    } as never;
    const wire = agentResponseCorrectionRequest.jsonOrThrow(value);
    const roundTripped = agentResponseCorrectionResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit type', () => {
    const value = {
      agentResponseCorrectionEvent: {
        originalAgentResponse: 'test-value',
        correctedAgentResponse: 'test-value',
        eventId: 1,
        responseId: 'test-value',
      },
    } as never;
    const wire = agentResponseCorrectionRequest.jsonOrThrow(value);
    const roundTripped = agentResponseCorrectionResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
