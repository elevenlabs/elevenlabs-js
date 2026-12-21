import { describe, it, expect } from '@jest/globals';
import {
  clientToolResult,
  clientToolResultRequest,
  clientToolResultResponse,
} from '../../../../src/api/types/ClientToolResult';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ClientToolResult', () => {
  it('round-trips fully populated', () => {
    const value = {
      type: 'client_tool_result',
      toolCallId: 'test-value',
      result: 'test-value',
      isError: true,
      errorType: 'user_rejected',
    } as never;
    const wire = clientToolResultRequest.jsonOrThrow(value);
    const roundTripped = clientToolResultResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit type', () => {
    const value = {
      toolCallId: 'test-value',
      result: 'test-value',
      isError: true,
      errorType: 'user_rejected',
    } as never;
    const wire = clientToolResultRequest.jsonOrThrow(value);
    const roundTripped = clientToolResultResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit errorType', () => {
    const value = {
      type: 'client_tool_result',
      toolCallId: 'test-value',
      result: 'test-value',
      isError: true,
    } as never;
    const wire = clientToolResultRequest.jsonOrThrow(value);
    const roundTripped = clientToolResultResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string toolCallId', () => {
    const value = {
      type: 'client_tool_result',
      toolCallId: 42,
      result: 'test-value',
      isError: true,
      errorType: 'user_rejected',
    } as unknown;
    expect(() => clientToolResultRequest.jsonOrThrow(value)).toThrow();
  });
});
