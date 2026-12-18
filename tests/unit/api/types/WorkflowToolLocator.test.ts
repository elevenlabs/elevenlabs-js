import { describe, it, expect } from '@jest/globals';
import {
  workflowToolLocator,
  workflowToolLocatorRequest,
  workflowToolLocatorResponse,
} from '../../../../src/api/types/WorkflowToolLocator';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WorkflowToolLocator', () => {
  it('round-trips fully populated', () => {
    const value = {
      toolId: 'test-value',
      schemaOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
    } as never;
    const wire = workflowToolLocatorRequest.jsonOrThrow(value);
    const roundTripped = workflowToolLocatorResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit schemaOverrides', () => {
    const value = { toolId: 'test-value' } as never;
    const wire = workflowToolLocatorRequest.jsonOrThrow(value);
    const roundTripped = workflowToolLocatorResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string toolId', () => {
    const value = {
      toolId: 42,
      schemaOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
    } as unknown;
    expect(() => workflowToolLocatorRequest.jsonOrThrow(value)).toThrow();
  });
});
