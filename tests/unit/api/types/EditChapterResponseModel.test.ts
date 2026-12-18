import { describe, it, expect } from '@jest/globals';
import {
  editChapterResponseModel,
  editChapterResponseModelRequest,
  editChapterResponseModelResponse,
} from '../../../../src/api/types/EditChapterResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('EditChapterResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      chapter: {
        chapterId: 'test-value',
        name: 'test-value',
        lastConversionDateUnix: 1,
        conversionProgress: 1,
        canBeDownloaded: true,
        state: 'default',
        hasVideo: true,
        hasVisualContent: true,
        voiceIds: ['test-value'],
        statistics: {
          charactersUnconverted: 1,
          charactersConverted: 1,
          paragraphsConverted: 1,
          paragraphsUnconverted: 1,
          creditsNeededToConvert: 1,
        },
        lastConversionError: 'test-value',
        content: {
          blocks: [
            {
              blockId: 'test-value',
              nodes: [
                {
                  projectVoiceRefId: 'test-value',
                  text: 'test-value',
                  voiceId: 'test-value',
                  type: 'tts_node',
                },
              ],
            },
          ],
        },
      },
    } as never;
    const wire = editChapterResponseModelRequest.jsonOrThrow(value);
    const roundTripped = editChapterResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
