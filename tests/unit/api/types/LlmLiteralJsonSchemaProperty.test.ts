import { describe, it, expect } from '@jest/globals';
import {
  llmLiteralJsonSchemaProperty,
  llmLiteralJsonSchemaPropertyRequest,
  llmLiteralJsonSchemaPropertyResponse,
} from '../../../../src/api/types/LlmLiteralJsonSchemaProperty';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('LlmLiteralJsonSchemaProperty', () => {
  it('round-trips fully populated', () => {
    const value = { type: 'boolean', description: 'test-value', enum: ['test-value'] } as never;
    const wire = llmLiteralJsonSchemaPropertyRequest.jsonOrThrow(value);
    const roundTripped = llmLiteralJsonSchemaPropertyResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit enum', () => {
    const value = { type: 'boolean', description: 'test-value' } as never;
    const wire = llmLiteralJsonSchemaPropertyRequest.jsonOrThrow(value);
    const roundTripped = llmLiteralJsonSchemaPropertyResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string description', () => {
    const value = { type: 'boolean', description: 42, enum: ['test-value'] } as unknown;
    expect(() => llmLiteralJsonSchemaPropertyRequest.jsonOrThrow(value)).toThrow();
  });
});
