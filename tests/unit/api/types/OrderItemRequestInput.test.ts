import { describe, it, expect } from '@jest/globals';
import {
  orderItemRequestInput,
  orderItemRequestInputRequest,
  orderItemRequestInputResponse,
} from '../../../../src/api/types/OrderItemRequestInput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('OrderItemRequestInput', () => {
  it('accepts branch: DubOrderItemRequest', () => {
    const value = {
      mediaId: 'test-value',
      sourceLanguage: 'test-value',
      destinationLanguages: ['test-value'],
      includeCaptions: true,
      includeSourceCaptions: true,
      instructions: 'test-value',
      captionsSdh: true,
      kind: 'dub',
    } as never;
    expect(() =>
      orderItemRequestInputResponse.parseOrThrow(orderItemRequestInputRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: SubtitleOrderItemRequest', () => {
    const value = {
      mediaIds: ['test-value'],
      sourceLanguage: 'test-value',
      destinationLanguages: ['test-value'],
      cueOptions: {
        minDurationMs: 2000,
        maxDurationMs: 4000,
        maxLinesPerCue: 1,
        maxCharsPerLine: 16,
        maxCharsPerS: 15,
        minGapBetweenCuesFrames: 0,
      },
      sdh: true,
      instructions: 'test-value',
      kind: 'subtitles',
    } as never;
    expect(() =>
      orderItemRequestInputResponse.parseOrThrow(orderItemRequestInputRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: TranscriptionOrderItemRequest', () => {
    const value = {
      mediaIds: ['test-value'],
      sourceLanguage: 'test-value',
      verbatim: true,
      instructions: 'test-value',
      kind: 'transcription',
    } as never;
    expect(() =>
      orderItemRequestInputResponse.parseOrThrow(orderItemRequestInputRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
});
