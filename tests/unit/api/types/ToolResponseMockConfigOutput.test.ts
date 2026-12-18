import { describe, it, expect } from '@jest/globals';
import {
  toolResponseMockConfigOutput,
  toolResponseMockConfigOutputRequest,
  toolResponseMockConfigOutputResponse,
} from '../../../../src/api/types/ToolResponseMockConfigOutput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ToolResponseMockConfigOutput', () => {
  it('round-trips fully populated', () => {
    const value = {
      parameterConditions: [
        { eval: { type: 'llm', description: 'test-value' }, path: 'test-value' },
      ],
      mockResult: 'test-value',
      isError: true,
    } as never;
    const wire = toolResponseMockConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = toolResponseMockConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit parameterConditions', () => {
    const value = { mockResult: 'test-value', isError: true } as never;
    const wire = toolResponseMockConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = toolResponseMockConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit isError', () => {
    const value = {
      parameterConditions: [
        { eval: { type: 'llm', description: 'test-value' }, path: 'test-value' },
      ],
      mockResult: 'test-value',
    } as never;
    const wire = toolResponseMockConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = toolResponseMockConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string mockResult', () => {
    const value = {
      parameterConditions: [
        { eval: { type: 'llm', description: 'test-value' }, path: 'test-value' },
      ],
      mockResult: 42,
      isError: true,
    } as unknown;
    expect(() => toolResponseMockConfigOutputRequest.jsonOrThrow(value)).toThrow();
  });
});
