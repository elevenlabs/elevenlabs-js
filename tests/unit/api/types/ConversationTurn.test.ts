import { describe, it, expect } from '@jest/globals';
import {
  conversationTurn,
  conversationTurnRequest,
  conversationTurnResponse,
} from '../../../../src/api/types/ConversationTurn';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConversationTurn', () => {
  it('round-trips fully populated', () => {
    const value = {
      turnId: 'test-value',
      status: 'in_progress',
      output: [
        { type: 'text', role: 'agent', id: 'test-value', text: 'test-value', createdAtUnixMs: 1 },
      ],
      error: { type: 'test-value', code: 'test-value', message: 'test-value' },
      requiredActions: [
        {
          type: 'client_tool_call',
          toolCallId: 'test-value',
          toolName: 'test-value',
          parameters: { key: {} },
        },
      ],
      streamCursor: 'test-value',
    } as never;
    const wire = conversationTurnRequest.jsonOrThrow(value);
    const roundTripped = conversationTurnResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit output', () => {
    const value = {
      turnId: 'test-value',
      status: 'in_progress',
      error: { type: 'test-value', code: 'test-value', message: 'test-value' },
      requiredActions: [
        {
          type: 'client_tool_call',
          toolCallId: 'test-value',
          toolName: 'test-value',
          parameters: { key: {} },
        },
      ],
      streamCursor: 'test-value',
    } as never;
    const wire = conversationTurnRequest.jsonOrThrow(value);
    const roundTripped = conversationTurnResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit error', () => {
    const value = {
      turnId: 'test-value',
      status: 'in_progress',
      output: [
        { type: 'text', role: 'agent', id: 'test-value', text: 'test-value', createdAtUnixMs: 1 },
      ],
      requiredActions: [
        {
          type: 'client_tool_call',
          toolCallId: 'test-value',
          toolName: 'test-value',
          parameters: { key: {} },
        },
      ],
      streamCursor: 'test-value',
    } as never;
    const wire = conversationTurnRequest.jsonOrThrow(value);
    const roundTripped = conversationTurnResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit requiredActions', () => {
    const value = {
      turnId: 'test-value',
      status: 'in_progress',
      output: [
        { type: 'text', role: 'agent', id: 'test-value', text: 'test-value', createdAtUnixMs: 1 },
      ],
      error: { type: 'test-value', code: 'test-value', message: 'test-value' },
      streamCursor: 'test-value',
    } as never;
    const wire = conversationTurnRequest.jsonOrThrow(value);
    const roundTripped = conversationTurnResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit streamCursor', () => {
    const value = {
      turnId: 'test-value',
      status: 'in_progress',
      output: [
        { type: 'text', role: 'agent', id: 'test-value', text: 'test-value', createdAtUnixMs: 1 },
      ],
      error: { type: 'test-value', code: 'test-value', message: 'test-value' },
      requiredActions: [
        {
          type: 'client_tool_call',
          toolCallId: 'test-value',
          toolName: 'test-value',
          parameters: { key: {} },
        },
      ],
    } as never;
    const wire = conversationTurnRequest.jsonOrThrow(value);
    const roundTripped = conversationTurnResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string turnId', () => {
    const value = {
      turnId: 42,
      status: 'in_progress',
      output: [
        { type: 'text', role: 'agent', id: 'test-value', text: 'test-value', createdAtUnixMs: 1 },
      ],
      error: { type: 'test-value', code: 'test-value', message: 'test-value' },
      requiredActions: [
        {
          type: 'client_tool_call',
          toolCallId: 'test-value',
          toolName: 'test-value',
          parameters: { key: {} },
        },
      ],
      streamCursor: 'test-value',
    } as unknown;
    expect(() => conversationTurnRequest.jsonOrThrow(value)).toThrow();
  });
});
