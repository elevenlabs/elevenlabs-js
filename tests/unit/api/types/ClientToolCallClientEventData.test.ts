import { describe, it, expect } from '@jest/globals';
import {
  clientToolCallClientEventData,
  clientToolCallClientEventDataRequest,
  clientToolCallClientEventDataResponse,
} from '../../../../src/api/types/ClientToolCallClientEventData';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ClientToolCallClientEventData', () => {
  it('round-trips fully populated', () => {
    const value = {
      toolName: 'test-value',
      toolCallId: 'test-value',
      parameters: { key: {} },
      eventId: 1,
      expectsResponse: true,
    } as never;
    const wire = clientToolCallClientEventDataRequest.jsonOrThrow(value);
    const roundTripped = clientToolCallClientEventDataResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string toolName', () => {
    const value = {
      toolName: 42,
      toolCallId: 'test-value',
      parameters: { key: {} },
      eventId: 1,
      expectsResponse: true,
    } as unknown;
    expect(() => clientToolCallClientEventDataRequest.jsonOrThrow(value)).toThrow();
  });
});
