import { describe, it, expect } from '@jest/globals';
import {
  getAgentLinkResponseModel,
  getAgentLinkResponseModelRequest,
  getAgentLinkResponseModelResponse,
} from '../../../../src/api/types/GetAgentLinkResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetAgentLinkResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      agentId: 'test-value',
      token: {
        agentId: 'test-value',
        conversationToken: 'test-value',
        expirationTimeUnixSecs: 1,
        conversationId: 'test-value',
        purpose: 'signed_url',
        tokenRequesterUserId: 'test-value',
      },
    } as never;
    const wire = getAgentLinkResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getAgentLinkResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit token', () => {
    const value = { agentId: 'test-value' } as never;
    const wire = getAgentLinkResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getAgentLinkResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string agentId', () => {
    const value = {
      agentId: 42,
      token: {
        agentId: 'test-value',
        conversationToken: 'test-value',
        expirationTimeUnixSecs: 1,
        conversationId: 'test-value',
        purpose: 'signed_url',
        tokenRequesterUserId: 'test-value',
      },
    } as unknown;
    expect(() => getAgentLinkResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
