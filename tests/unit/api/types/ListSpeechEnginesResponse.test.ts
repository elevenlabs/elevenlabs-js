import { describe, it, expect } from '@jest/globals';
import {
  listSpeechEnginesResponse,
  listSpeechEnginesResponseRequest,
  listSpeechEnginesResponseResponse,
} from '../../../../src/api/types/ListSpeechEnginesResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ListSpeechEnginesResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      speechEngines: [
        {
          speechEngineId: 'test-value',
          name: 'test-value',
          voiceId: 'test-value',
          createdAtUnixSecs: 1,
          updatedAtUnixSecs: 1,
          tags: ['test-value'],
          accessInfo: {
            isCreator: true,
            creatorName: 'test-value',
            creatorEmail: 'test-value',
            role: 'admin',
          },
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
    } as never;
    const wire = listSpeechEnginesResponseRequest.jsonOrThrow(value);
    const roundTripped = listSpeechEnginesResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit nextCursor', () => {
    const value = {
      speechEngines: [
        {
          speechEngineId: 'test-value',
          name: 'test-value',
          voiceId: 'test-value',
          createdAtUnixSecs: 1,
          updatedAtUnixSecs: 1,
          tags: ['test-value'],
          accessInfo: {
            isCreator: true,
            creatorName: 'test-value',
            creatorEmail: 'test-value',
            role: 'admin',
          },
        },
      ],
      hasMore: true,
    } as never;
    const wire = listSpeechEnginesResponseRequest.jsonOrThrow(value);
    const roundTripped = listSpeechEnginesResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
