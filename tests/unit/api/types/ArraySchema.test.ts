import { describe, it, expect } from '@jest/globals';
import {
  arraySchema,
  arraySchemaRequest,
  arraySchemaResponse,
} from '../../../../src/api/types/ArraySchema';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ArraySchema', () => {
  it('round-trips fully populated', () => {
    const value = {
      title: 'test-value',
      description: 'test-value',
      items: {
        title: 'test-value',
        description: 'test-value',
        enum: ['test-value'],
        type: 'string',
      },
    } as never;
    const wire = arraySchemaRequest.jsonOrThrow(value);
    const roundTripped = arraySchemaResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit title', () => {
    const value = {
      description: 'test-value',
      items: {
        title: 'test-value',
        description: 'test-value',
        enum: ['test-value'],
        type: 'string',
      },
    } as never;
    const wire = arraySchemaRequest.jsonOrThrow(value);
    const roundTripped = arraySchemaResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit description', () => {
    const value = {
      title: 'test-value',
      items: {
        title: 'test-value',
        description: 'test-value',
        enum: ['test-value'],
        type: 'string',
      },
    } as never;
    const wire = arraySchemaRequest.jsonOrThrow(value);
    const roundTripped = arraySchemaResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
