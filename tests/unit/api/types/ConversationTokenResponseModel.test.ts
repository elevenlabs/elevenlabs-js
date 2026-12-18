import { describe, it, expect } from '@jest/globals';
import {
  conversationTokenResponseModel,
  conversationTokenResponseModelRequest,
  conversationTokenResponseModelResponse,
} from '../../../../src/api/types/ConversationTokenResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConversationTokenResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      agentId: 'test-value',
      conversationToken: 'test-value',
      expirationTimeUnixSecs: 1,
      conversationId: 'test-value',
      purpose: 'signed_url',
      tokenRequesterUserId: 'test-value',
    } as never;
    const wire = conversationTokenResponseModelRequest.jsonOrThrow(value);
    const roundTripped = conversationTokenResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit expirationTimeUnixSecs', () => {
    const value = {
      agentId: 'test-value',
      conversationToken: 'test-value',
      conversationId: 'test-value',
      purpose: 'signed_url',
      tokenRequesterUserId: 'test-value',
    } as never;
    const wire = conversationTokenResponseModelRequest.jsonOrThrow(value);
    const roundTripped = conversationTokenResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit conversationId', () => {
    const value = {
      agentId: 'test-value',
      conversationToken: 'test-value',
      expirationTimeUnixSecs: 1,
      purpose: 'signed_url',
      tokenRequesterUserId: 'test-value',
    } as never;
    const wire = conversationTokenResponseModelRequest.jsonOrThrow(value);
    const roundTripped = conversationTokenResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit tokenRequesterUserId', () => {
    const value = {
      agentId: 'test-value',
      conversationToken: 'test-value',
      expirationTimeUnixSecs: 1,
      conversationId: 'test-value',
      purpose: 'signed_url',
    } as never;
    const wire = conversationTokenResponseModelRequest.jsonOrThrow(value);
    const roundTripped = conversationTokenResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string agentId', () => {
    const value = {
      agentId: 42,
      conversationToken: 'test-value',
      expirationTimeUnixSecs: 1,
      conversationId: 'test-value',
      purpose: 'signed_url',
      tokenRequesterUserId: 'test-value',
    } as unknown;
    expect(() => conversationTokenResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
