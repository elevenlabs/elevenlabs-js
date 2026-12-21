import { describe, it, expect } from '@jest/globals';
import {
  objectSchema,
  objectSchemaRequest,
  objectSchemaResponse,
} from '../../../../src/api/types/ObjectSchema';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ObjectSchema', () => {
  it('round-trips fully populated', () => {
    const value = {
      title: 'test-value',
      description: 'test-value',
      properties: {
        key: {
          title: 'test-value',
          description: 'test-value',
          enum: ['test-value'],
          type: 'string',
        },
      },
      required: ['test-value'],
    } as never;
    const wire = objectSchemaRequest.jsonOrThrow(value);
    const roundTripped = objectSchemaResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit title', () => {
    const value = {
      description: 'test-value',
      properties: {
        key: {
          title: 'test-value',
          description: 'test-value',
          enum: ['test-value'],
          type: 'string',
        },
      },
      required: ['test-value'],
    } as never;
    const wire = objectSchemaRequest.jsonOrThrow(value);
    const roundTripped = objectSchemaResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit description', () => {
    const value = {
      title: 'test-value',
      properties: {
        key: {
          title: 'test-value',
          description: 'test-value',
          enum: ['test-value'],
          type: 'string',
        },
      },
      required: ['test-value'],
    } as never;
    const wire = objectSchemaRequest.jsonOrThrow(value);
    const roundTripped = objectSchemaResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit properties', () => {
    const value = {
      title: 'test-value',
      description: 'test-value',
      required: ['test-value'],
    } as never;
    const wire = objectSchemaRequest.jsonOrThrow(value);
    const roundTripped = objectSchemaResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit required', () => {
    const value = {
      title: 'test-value',
      description: 'test-value',
      properties: {
        key: {
          title: 'test-value',
          description: 'test-value',
          enum: ['test-value'],
          type: 'string',
        },
      },
    } as never;
    const wire = objectSchemaRequest.jsonOrThrow(value);
    const roundTripped = objectSchemaResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
