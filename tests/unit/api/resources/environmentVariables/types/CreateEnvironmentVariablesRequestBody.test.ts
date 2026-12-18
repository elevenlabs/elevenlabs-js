import { describe, it, expect } from '@jest/globals';
import {
  createEnvironmentVariablesRequestBody,
  createEnvironmentVariablesRequestBodyRequest,
  createEnvironmentVariablesRequestBodyResponse,
} from '../../../../../../src/api/resources/environmentVariables/types/CreateEnvironmentVariablesRequestBody';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CreateEnvironmentVariablesRequestBody', () => {
  it('accepts branch: CreateStringEnvironmentVariableRequest', () => {
    const value = { type: 'string', label: 'test-value', values: { key: 'test-value' } } as never;
    expect(() =>
      createEnvironmentVariablesRequestBodyResponse.parseOrThrow(
        createEnvironmentVariablesRequestBodyRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: CreateSecretEnvironmentVariableRequest', () => {
    const value = {
      type: 'secret',
      label: 'test-value',
      values: { key: { secretId: 'test-value' } },
    } as never;
    expect(() =>
      createEnvironmentVariablesRequestBodyResponse.parseOrThrow(
        createEnvironmentVariablesRequestBodyRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: CreateAuthConnectionEnvironmentVariableRequest', () => {
    const value = {
      type: 'auth_connection',
      label: 'test-value',
      values: { key: { authConnectionId: 'test-value' } },
    } as never;
    expect(() =>
      createEnvironmentVariablesRequestBodyResponse.parseOrThrow(
        createEnvironmentVariablesRequestBodyRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
