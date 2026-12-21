import { describe, it, expect } from '@jest/globals';
import {
  exportUserMemoryResponseModel,
  exportUserMemoryResponseModelRequest,
  exportUserMemoryResponseModelResponse,
} from '../../../../src/api/types/ExportUserMemoryResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ExportUserMemoryResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      agentId: 'test-value',
      userId: 'test-value',
      exportedAtUnixSecs: 1,
      entities: [
        {
          id: 'test-value',
          name: 'test-value',
          type: 'test-value',
          isUser: true,
          relations: [
            {
              id: 'test-value',
              attribute: 'test-value',
              text: 'test-value',
              validFrom: 'test-value',
              validTo: 'test-value',
              learnedAtUnixSecs: 1,
              invalidatedAtUnixSecs: 1,
              referenceCount: 1,
              lastSeenConversationId: 'test-value',
            },
          ],
          facts: [
            {
              id: 'test-value',
              attribute: 'test-value',
              text: 'test-value',
              validFrom: 'test-value',
              validTo: 'test-value',
              learnedAtUnixSecs: 1,
              invalidatedAtUnixSecs: 1,
              referenceCount: 1,
              lastSeenConversationId: 'test-value',
            },
          ],
          events: [
            {
              id: 'test-value',
              attribute: 'test-value',
              text: 'test-value',
              validFrom: 'test-value',
              validTo: 'test-value',
              learnedAtUnixSecs: 1,
              invalidatedAtUnixSecs: 1,
              referenceCount: 1,
              lastSeenConversationId: 'test-value',
            },
          ],
        },
      ],
    } as never;
    const wire = exportUserMemoryResponseModelRequest.jsonOrThrow(value);
    const roundTripped = exportUserMemoryResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string agentId', () => {
    const value = {
      agentId: 42,
      userId: 'test-value',
      exportedAtUnixSecs: 1,
      entities: [
        {
          id: 'test-value',
          name: 'test-value',
          type: 'test-value',
          isUser: true,
          relations: [
            {
              id: 'test-value',
              attribute: 'test-value',
              text: 'test-value',
              validFrom: 'test-value',
              validTo: 'test-value',
              learnedAtUnixSecs: 1,
              invalidatedAtUnixSecs: 1,
              referenceCount: 1,
              lastSeenConversationId: 'test-value',
            },
          ],
          facts: [
            {
              id: 'test-value',
              attribute: 'test-value',
              text: 'test-value',
              validFrom: 'test-value',
              validTo: 'test-value',
              learnedAtUnixSecs: 1,
              invalidatedAtUnixSecs: 1,
              referenceCount: 1,
              lastSeenConversationId: 'test-value',
            },
          ],
          events: [
            {
              id: 'test-value',
              attribute: 'test-value',
              text: 'test-value',
              validFrom: 'test-value',
              validTo: 'test-value',
              learnedAtUnixSecs: 1,
              invalidatedAtUnixSecs: 1,
              referenceCount: 1,
              lastSeenConversationId: 'test-value',
            },
          ],
        },
      ],
    } as unknown;
    expect(() => exportUserMemoryResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
