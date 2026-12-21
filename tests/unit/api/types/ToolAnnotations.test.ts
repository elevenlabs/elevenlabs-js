import { describe, it, expect } from '@jest/globals';
import {
  toolAnnotations,
  toolAnnotationsRequest,
  toolAnnotationsResponse,
} from '../../../../src/api/types/ToolAnnotations';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ToolAnnotations', () => {
  it('round-trips fully populated', () => {
    const value = {
      title: 'test-value',
      readOnlyHint: true,
      destructiveHint: true,
      idempotentHint: true,
      openWorldHint: true,
    } as never;
    const wire = toolAnnotationsRequest.jsonOrThrow(value);
    const roundTripped = toolAnnotationsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit title', () => {
    const value = {
      readOnlyHint: true,
      destructiveHint: true,
      idempotentHint: true,
      openWorldHint: true,
    } as never;
    const wire = toolAnnotationsRequest.jsonOrThrow(value);
    const roundTripped = toolAnnotationsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit readOnlyHint', () => {
    const value = {
      title: 'test-value',
      destructiveHint: true,
      idempotentHint: true,
      openWorldHint: true,
    } as never;
    const wire = toolAnnotationsRequest.jsonOrThrow(value);
    const roundTripped = toolAnnotationsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit destructiveHint', () => {
    const value = {
      title: 'test-value',
      readOnlyHint: true,
      idempotentHint: true,
      openWorldHint: true,
    } as never;
    const wire = toolAnnotationsRequest.jsonOrThrow(value);
    const roundTripped = toolAnnotationsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit idempotentHint', () => {
    const value = {
      title: 'test-value',
      readOnlyHint: true,
      destructiveHint: true,
      openWorldHint: true,
    } as never;
    const wire = toolAnnotationsRequest.jsonOrThrow(value);
    const roundTripped = toolAnnotationsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit openWorldHint', () => {
    const value = {
      title: 'test-value',
      readOnlyHint: true,
      destructiveHint: true,
      idempotentHint: true,
    } as never;
    const wire = toolAnnotationsRequest.jsonOrThrow(value);
    const roundTripped = toolAnnotationsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
