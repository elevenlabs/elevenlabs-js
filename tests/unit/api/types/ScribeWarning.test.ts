import { describe, it, expect } from '@jest/globals';
import {
  scribeWarning,
  scribeWarningRequest,
  scribeWarningResponse,
} from '../../../../src/api/types/ScribeWarning';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ScribeWarning', () => {
  it('round-trips fully populated', () => {
    const value = { messageType: 'warning', channelIndex: 1, warning: 'test-value' } as never;
    const wire = scribeWarningRequest.jsonOrThrow(value);
    const roundTripped = scribeWarningResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit messageType', () => {
    const value = { channelIndex: 1, warning: 'test-value' } as never;
    const wire = scribeWarningRequest.jsonOrThrow(value);
    const roundTripped = scribeWarningResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit channelIndex', () => {
    const value = { messageType: 'warning', warning: 'test-value' } as never;
    const wire = scribeWarningRequest.jsonOrThrow(value);
    const roundTripped = scribeWarningResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string warning', () => {
    const value = { messageType: 'warning', channelIndex: 1, warning: 42 } as unknown;
    expect(() => scribeWarningRequest.jsonOrThrow(value)).toThrow();
  });
});
