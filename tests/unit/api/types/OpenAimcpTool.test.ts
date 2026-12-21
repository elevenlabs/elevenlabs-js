import { describe, it, expect } from '@jest/globals';
import {
  openAimcpTool,
  openAimcpToolRequest,
  openAimcpToolResponse,
} from '../../../../src/api/types/OpenAimcpTool';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('OpenAimcpTool', () => {
  it('round-trips fully populated', () => {
    const value = {
      serverLabel: 'test-value',
      serverUrl: 'test-value',
      authorization: 'test-value',
      allowedTools: ['test-value'],
      requireApproval: 'never',
    } as never;
    const wire = openAimcpToolRequest.jsonOrThrow(value);
    const roundTripped = openAimcpToolResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit authorization', () => {
    const value = {
      serverLabel: 'test-value',
      serverUrl: 'test-value',
      allowedTools: ['test-value'],
      requireApproval: 'never',
    } as never;
    const wire = openAimcpToolRequest.jsonOrThrow(value);
    const roundTripped = openAimcpToolResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit allowedTools', () => {
    const value = {
      serverLabel: 'test-value',
      serverUrl: 'test-value',
      authorization: 'test-value',
      requireApproval: 'never',
    } as never;
    const wire = openAimcpToolRequest.jsonOrThrow(value);
    const roundTripped = openAimcpToolResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit requireApproval', () => {
    const value = {
      serverLabel: 'test-value',
      serverUrl: 'test-value',
      authorization: 'test-value',
      allowedTools: ['test-value'],
    } as never;
    const wire = openAimcpToolRequest.jsonOrThrow(value);
    const roundTripped = openAimcpToolResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string serverLabel', () => {
    const value = {
      serverLabel: 42,
      serverUrl: 'test-value',
      authorization: 'test-value',
      allowedTools: ['test-value'],
      requireApproval: 'never',
    } as unknown;
    expect(() => openAimcpToolRequest.jsonOrThrow(value)).toThrow();
  });
});
