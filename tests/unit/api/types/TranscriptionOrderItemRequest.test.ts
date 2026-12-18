import { describe, it, expect } from '@jest/globals';
import {
  transcriptionOrderItemRequest,
  transcriptionOrderItemRequestRequest,
  transcriptionOrderItemRequestResponse,
} from '../../../../src/api/types/TranscriptionOrderItemRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TranscriptionOrderItemRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      mediaIds: ['test-value'],
      sourceLanguage: 'test-value',
      verbatim: true,
      instructions: 'test-value',
    } as never;
    const wire = transcriptionOrderItemRequestRequest.jsonOrThrow(value);
    const roundTripped = transcriptionOrderItemRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit verbatim', () => {
    const value = {
      mediaIds: ['test-value'],
      sourceLanguage: 'test-value',
      instructions: 'test-value',
    } as never;
    const wire = transcriptionOrderItemRequestRequest.jsonOrThrow(value);
    const roundTripped = transcriptionOrderItemRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit instructions', () => {
    const value = {
      mediaIds: ['test-value'],
      sourceLanguage: 'test-value',
      verbatim: true,
    } as never;
    const wire = transcriptionOrderItemRequestRequest.jsonOrThrow(value);
    const roundTripped = transcriptionOrderItemRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string sourceLanguage', () => {
    const value = {
      mediaIds: ['test-value'],
      sourceLanguage: 42,
      verbatim: true,
      instructions: 'test-value',
    } as unknown;
    expect(() => transcriptionOrderItemRequestRequest.jsonOrThrow(value)).toThrow();
  });
});
