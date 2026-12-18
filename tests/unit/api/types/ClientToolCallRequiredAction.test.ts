import { describe, it, expect } from '@jest/globals';
import {
  clientToolCallRequiredAction,
  clientToolCallRequiredActionRequest,
  clientToolCallRequiredActionResponse,
} from '../../../../src/api/types/ClientToolCallRequiredAction';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ClientToolCallRequiredAction', () => {
  it('round-trips fully populated', () => {
    const value = {
      type: 'client_tool_call',
      toolCallId: 'test-value',
      toolName: 'test-value',
      parameters: { key: {} },
    } as never;
    const wire = clientToolCallRequiredActionRequest.jsonOrThrow(value);
    const roundTripped = clientToolCallRequiredActionResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit type', () => {
    const value = {
      toolCallId: 'test-value',
      toolName: 'test-value',
      parameters: { key: {} },
    } as never;
    const wire = clientToolCallRequiredActionRequest.jsonOrThrow(value);
    const roundTripped = clientToolCallRequiredActionResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string toolCallId', () => {
    const value = {
      type: 'client_tool_call',
      toolCallId: 42,
      toolName: 'test-value',
      parameters: { key: {} },
    } as unknown;
    expect(() => clientToolCallRequiredActionRequest.jsonOrThrow(value)).toThrow();
  });
});
