import { describe, it, expect } from '@jest/globals';
import {
  bodyDuplicateAgentV1ConvaiAgentsAgentIdDuplicatePost,
  bodyDuplicateAgentV1ConvaiAgentsAgentIdDuplicatePostRequest,
  bodyDuplicateAgentV1ConvaiAgentsAgentIdDuplicatePostResponse,
} from '../../../../../../src/api/resources/agents/types/BodyDuplicateAgentV1ConvaiAgentsAgentIdDuplicatePost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyDuplicateAgentV1ConvaiAgentsAgentIdDuplicatePost', () => {
  it('round-trips fully populated', () => {
    const value = { name: 'test-value' } as never;
    const wire = bodyDuplicateAgentV1ConvaiAgentsAgentIdDuplicatePostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyDuplicateAgentV1ConvaiAgentsAgentIdDuplicatePostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit name', () => {
    const value = {} as never;
    const wire = bodyDuplicateAgentV1ConvaiAgentsAgentIdDuplicatePostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyDuplicateAgentV1ConvaiAgentsAgentIdDuplicatePostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
