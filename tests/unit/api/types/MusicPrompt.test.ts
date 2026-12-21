import { describe, it, expect } from '@jest/globals';
import {
  musicPrompt,
  musicPromptRequest,
  musicPromptResponse,
} from '../../../../src/api/types/MusicPrompt';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('MusicPrompt', () => {
  it('round-trips fully populated', () => {
    const value = {
      positiveGlobalStyles: ['test-value'],
      negativeGlobalStyles: ['test-value'],
      sections: [
        {
          sectionName: 'test-value',
          positiveLocalStyles: ['test-value'],
          negativeLocalStyles: ['test-value'],
          durationMs: 3000,
          lines: ['test-value'],
          sourceFrom: { songId: 'test-value', range: { startMs: 1, endMs: 1 } },
        },
      ],
    } as never;
    const wire = musicPromptRequest.jsonOrThrow(value);
    const roundTripped = musicPromptResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
