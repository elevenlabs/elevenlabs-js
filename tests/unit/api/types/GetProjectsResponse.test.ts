import { describe, it, expect } from '@jest/globals';
import {
  getProjectsResponse,
  getProjectsResponseRequest,
  getProjectsResponseResponse,
} from '../../../../src/api/types/GetProjectsResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetProjectsResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      projects: [
        {
          projectId: 'test-value',
          name: 'test-value',
          createDateUnix: 1,
          createdByUserId: 'test-value',
          defaultTitleVoiceRefId: 'test-value',
          defaultParagraphVoiceRefId: 'test-value',
          defaultModelId: 'test-value',
          lastConversionDateUnix: 1,
          canBeDownloaded: true,
          title: 'test-value',
          author: 'test-value',
          description: 'test-value',
          genres: ['test-value'],
          coverImageUrl: 'test-value',
          targetAudience: 'children',
          language: 'test-value',
          contentType: 'test-value',
          originalPublicationDate: 'test-value',
          matureContent: true,
          isbnNumber: 'test-value',
          volumeNormalization: true,
          state: 'creating',
          accessLevel: 'admin',
          fiction: 'fiction',
          qualityCheckOn: true,
          qualityCheckOnWhenBulkConvert: true,
          creationMeta: { creationProgress: 1, status: 'draft', type: 'blank' },
          sourceType: 'blank',
          chaptersEnabled: true,
          captionsEnabled: true,
          captionStyle: {
            textFont: 'test-value',
            textScale: 1,
            textColor: 'test-value',
            backgroundEnabled: true,
            backgroundColor: 'test-value',
            backgroundOpacity: 1,
            backgroundBlur: 1,
            backgroundBorderRadius: 1,
            wordHighlightsEnabled: true,
            wordHighlightsColor: 'test-value',
            wordHighlightsBackgroundColor: 'test-value',
            wordHighlightsOpacity: 1,
            wordHighlightsBorderRadius: 1,
            wordHighlightsBlur: 1,
            cursorEnabled: true,
            widthPct: 1,
            autoBreakEnabled: true,
            maxLinesPerSection: 1,
            maxWordsPerLine: 1,
          },
          captionStyleTemplateOverrides: {
            key: {
              textFont: 'test-value',
              textScale: 1,
              textColor: 'test-value',
              backgroundEnabled: true,
              backgroundColor: 'test-value',
              backgroundOpacity: 1,
              backgroundBlur: 1,
              backgroundBorderRadius: 1,
              wordHighlightsEnabled: true,
              wordHighlightsColor: 'test-value',
              wordHighlightsBackgroundColor: 'test-value',
              wordHighlightsOpacity: 1,
              wordHighlightsBorderRadius: 1,
              wordHighlightsBlur: 1,
              cursorEnabled: true,
              widthPct: 1,
              autoBreakEnabled: true,
              maxLinesPerSection: 1,
              maxWordsPerLine: 1,
            },
          },
          publicShareId: 'test-value',
          aspectRatio: '16:9',
          agentSettings: {},
          defaultTitleVoiceId: 'test-value',
          defaultParagraphVoiceId: 'test-value',
        },
      ],
    } as never;
    const wire = getProjectsResponseRequest.jsonOrThrow(value);
    const roundTripped = getProjectsResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
