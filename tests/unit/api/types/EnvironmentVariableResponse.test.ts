import { describe, it, expect } from '@jest/globals';
import {
  environmentVariableResponse,
  environmentVariableResponseRequest,
  environmentVariableResponseResponse,
} from '../../../../src/api/types/EnvironmentVariableResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('EnvironmentVariableResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      label: 'test-value',
      createdAtUnixSecs: 1,
      updatedAtUnixSecs: 1,
      createdByUserId: 'test-value',
      type: 'string',
      id: 'test-value',
      workspaceId: 'test-value',
      values: { key: 'test-value' },
    } as never;
    const wire = environmentVariableResponseRequest.jsonOrThrow(value);
    const roundTripped = environmentVariableResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit createdByUserId', () => {
    const value = {
      label: 'test-value',
      createdAtUnixSecs: 1,
      updatedAtUnixSecs: 1,
      type: 'string',
      id: 'test-value',
      workspaceId: 'test-value',
      values: { key: 'test-value' },
    } as never;
    const wire = environmentVariableResponseRequest.jsonOrThrow(value);
    const roundTripped = environmentVariableResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string label', () => {
    const value = {
      label: 42,
      createdAtUnixSecs: 1,
      updatedAtUnixSecs: 1,
      createdByUserId: 'test-value',
      type: 'string',
      id: 'test-value',
      workspaceId: 'test-value',
      values: { key: 'test-value' },
    } as unknown;
    expect(() => environmentVariableResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
