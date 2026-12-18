import { describe, it, expect } from '@jest/globals';
import {
  queryParamsJsonSchemaOutput,
  queryParamsJsonSchemaOutputRequest,
  queryParamsJsonSchemaOutputResponse,
} from '../../../../src/api/types/QueryParamsJsonSchemaOutput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('QueryParamsJsonSchemaOutput', () => {
  it('round-trips fully populated', () => {
    const value = {
      properties: {
        key: {
          type: 'boolean',
          description: 'test-value',
          enum: ['test-value'],
          isSystemProvided: true,
          dynamicVariable: 'test-value',
          allowedValuesDynamicVariable: 'test-value',
          isOmitted: true,
        },
      },
      required: ['test-value'],
    } as never;
    const wire = queryParamsJsonSchemaOutputRequest.jsonOrThrow(value);
    const roundTripped = queryParamsJsonSchemaOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit required', () => {
    const value = {
      properties: {
        key: {
          type: 'boolean',
          description: 'test-value',
          enum: ['test-value'],
          isSystemProvided: true,
          dynamicVariable: 'test-value',
          allowedValuesDynamicVariable: 'test-value',
          isOmitted: true,
        },
      },
    } as never;
    const wire = queryParamsJsonSchemaOutputRequest.jsonOrThrow(value);
    const roundTripped = queryParamsJsonSchemaOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
