import { describe, it, expect } from '@jest/globals';
import {
  postAgentAvatarResponseModel,
  postAgentAvatarResponseModelRequest,
  postAgentAvatarResponseModelResponse,
} from '../../../../src/api/types/PostAgentAvatarResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('PostAgentAvatarResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = { agentId: 'test-value', avatarUrl: 'test-value' } as never;
    const wire = postAgentAvatarResponseModelRequest.jsonOrThrow(value);
    const roundTripped = postAgentAvatarResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit avatarUrl', () => {
    const value = { agentId: 'test-value' } as never;
    const wire = postAgentAvatarResponseModelRequest.jsonOrThrow(value);
    const roundTripped = postAgentAvatarResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string agentId', () => {
    const value = { agentId: 42, avatarUrl: 'test-value' } as unknown;
    expect(() => postAgentAvatarResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
