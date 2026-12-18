import { describe, it, expect } from '@jest/globals';
import {
  renderedUserMemoryFact,
  renderedUserMemoryFactRequest,
  renderedUserMemoryFactResponse,
} from '../../../../src/api/types/RenderedUserMemoryFact';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('RenderedUserMemoryFact', () => {
  it('round-trips fully populated', () => {
    const value = {
      id: 'test-value',
      attribute: 'test-value',
      text: 'test-value',
      validFrom: 'test-value',
      validTo: 'test-value',
      learnedAtUnixSecs: 1,
      invalidatedAtUnixSecs: 1,
      referenceCount: 1,
      lastSeenConversationId: 'test-value',
    } as never;
    const wire = renderedUserMemoryFactRequest.jsonOrThrow(value);
    const roundTripped = renderedUserMemoryFactResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit validFrom', () => {
    const value = {
      id: 'test-value',
      attribute: 'test-value',
      text: 'test-value',
      validTo: 'test-value',
      learnedAtUnixSecs: 1,
      invalidatedAtUnixSecs: 1,
      referenceCount: 1,
      lastSeenConversationId: 'test-value',
    } as never;
    const wire = renderedUserMemoryFactRequest.jsonOrThrow(value);
    const roundTripped = renderedUserMemoryFactResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit validTo', () => {
    const value = {
      id: 'test-value',
      attribute: 'test-value',
      text: 'test-value',
      validFrom: 'test-value',
      learnedAtUnixSecs: 1,
      invalidatedAtUnixSecs: 1,
      referenceCount: 1,
      lastSeenConversationId: 'test-value',
    } as never;
    const wire = renderedUserMemoryFactRequest.jsonOrThrow(value);
    const roundTripped = renderedUserMemoryFactResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit invalidatedAtUnixSecs', () => {
    const value = {
      id: 'test-value',
      attribute: 'test-value',
      text: 'test-value',
      validFrom: 'test-value',
      validTo: 'test-value',
      learnedAtUnixSecs: 1,
      referenceCount: 1,
      lastSeenConversationId: 'test-value',
    } as never;
    const wire = renderedUserMemoryFactRequest.jsonOrThrow(value);
    const roundTripped = renderedUserMemoryFactResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string id', () => {
    const value = {
      id: 42,
      attribute: 'test-value',
      text: 'test-value',
      validFrom: 'test-value',
      validTo: 'test-value',
      learnedAtUnixSecs: 1,
      invalidatedAtUnixSecs: 1,
      referenceCount: 1,
      lastSeenConversationId: 'test-value',
    } as unknown;
    expect(() => renderedUserMemoryFactRequest.jsonOrThrow(value)).toThrow();
  });
});
