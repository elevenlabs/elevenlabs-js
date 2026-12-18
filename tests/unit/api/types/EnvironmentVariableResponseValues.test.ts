import { describe, it, expect } from '@jest/globals';
import {
  environmentVariableResponseValues,
  environmentVariableResponseValuesRequest,
  environmentVariableResponseValuesResponse,
} from '../../../../src/api/types/EnvironmentVariableResponseValues';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('EnvironmentVariableResponseValues', () => {
  it('accepts branch: 0', () => {
    const value = { key: 'test-value' } as never;
    expect(() =>
      environmentVariableResponseValuesResponse.parseOrThrow(
        environmentVariableResponseValuesRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: 1', () => {
    const value = { key: { secretId: 'test-value' } } as never;
    expect(() =>
      environmentVariableResponseValuesResponse.parseOrThrow(
        environmentVariableResponseValuesRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: 2', () => {
    const value = { key: { authConnectionId: 'test-value' } } as never;
    expect(() =>
      environmentVariableResponseValuesResponse.parseOrThrow(
        environmentVariableResponseValuesRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
