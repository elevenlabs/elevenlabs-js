import { describe, it, expect } from '@jest/globals';
import {
  getSipLogMessagesResponse,
  getSipLogMessagesResponseRequest,
  getSipLogMessagesResponseResponse,
} from '../../../../src/api/types/GetSipLogMessagesResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetSipLogMessagesResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      sipMessages: [
        {
          callId: 'test-value',
          phoneNumbers: ['test-value'],
          localAddress: 'test-value',
          remoteAddress: 'test-value',
          transport: 'test-value',
          rawMessage: 'test-value',
          errorMessage: 'test-value',
          direction: 'in',
          createdAtUnixMicro: 1,
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
    } as never;
    const wire = getSipLogMessagesResponseRequest.jsonOrThrow(value);
    const roundTripped = getSipLogMessagesResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit nextCursor', () => {
    const value = {
      sipMessages: [
        {
          callId: 'test-value',
          phoneNumbers: ['test-value'],
          localAddress: 'test-value',
          remoteAddress: 'test-value',
          transport: 'test-value',
          rawMessage: 'test-value',
          errorMessage: 'test-value',
          direction: 'in',
          createdAtUnixMicro: 1,
        },
      ],
      hasMore: true,
    } as never;
    const wire = getSipLogMessagesResponseRequest.jsonOrThrow(value);
    const roundTripped = getSipLogMessagesResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit hasMore', () => {
    const value = {
      sipMessages: [
        {
          callId: 'test-value',
          phoneNumbers: ['test-value'],
          localAddress: 'test-value',
          remoteAddress: 'test-value',
          transport: 'test-value',
          rawMessage: 'test-value',
          errorMessage: 'test-value',
          direction: 'in',
          createdAtUnixMicro: 1,
        },
      ],
      nextCursor: 'test-value',
    } as never;
    const wire = getSipLogMessagesResponseRequest.jsonOrThrow(value);
    const roundTripped = getSipLogMessagesResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
