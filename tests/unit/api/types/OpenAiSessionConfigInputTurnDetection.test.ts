import { describe, it, expect } from '@jest/globals';
import {
  openAiSessionConfigInputTurnDetection,
  openAiSessionConfigInputTurnDetectionRequest,
  openAiSessionConfigInputTurnDetectionResponse,
} from '../../../../src/api/types/OpenAiSessionConfigInputTurnDetection';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('OpenAiSessionConfigInputTurnDetection', () => {
  it('accepts branch: OpenAiTurnDetection', () => {
    const value = {
      type: 'semantic_vad',
      eagerness: 'low',
      createResponse: true,
      interruptResponse: true,
      threshold: 1,
      prefixPaddingMs: 1,
      silenceDurationMs: 1,
      turnTimeout: 1,
    } as never;
    expect(() =>
      openAiSessionConfigInputTurnDetectionResponse.parseOrThrow(
        openAiSessionConfigInputTurnDetectionRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: 1', () => {
    const value = 'test-value' as never;
    expect(() =>
      openAiSessionConfigInputTurnDetectionResponse.parseOrThrow(
        openAiSessionConfigInputTurnDetectionRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
