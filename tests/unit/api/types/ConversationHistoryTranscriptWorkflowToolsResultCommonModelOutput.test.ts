import { describe, it, expect } from '@jest/globals';
import {
  conversationHistoryTranscriptWorkflowToolsResultCommonModelOutput,
  conversationHistoryTranscriptWorkflowToolsResultCommonModelOutputRequest,
  conversationHistoryTranscriptWorkflowToolsResultCommonModelOutputResponse,
} from '../../../../src/api/types/ConversationHistoryTranscriptWorkflowToolsResultCommonModelOutput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConversationHistoryTranscriptWorkflowToolsResultCommonModelOutput', () => {
  it('round-trips fully populated', () => {
    const value = {
      requestId: 'test-value',
      toolName: 'test-value',
      toolId: 'test-value',
      resultValue: 'test-value',
      isError: true,
      isBlocked: true,
      toolHasBeenCalled: true,
      toolLatencySecs: 1,
      errorType: 'test-value',
      rawErrorMessage: 'test-value',
      dynamicVariableUpdates: [
        {
          variableName: 'test-value',
          oldValue: 'test-value',
          newValue: 'test-value',
          updatedAt: 1,
          toolName: 'test-value',
          toolRequestId: 'test-value',
        },
      ],
      type: 'workflow',
      result: {
        steps: [
          { stepLatencySecs: 1, edgeId: 'test-value', targetNodeId: 'test-value', type: 'edge' },
        ],
      },
    } as never;
    const wire =
      conversationHistoryTranscriptWorkflowToolsResultCommonModelOutputRequest.jsonOrThrow(value);
    const roundTripped =
      conversationHistoryTranscriptWorkflowToolsResultCommonModelOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit toolId', () => {
    const value = {
      requestId: 'test-value',
      toolName: 'test-value',
      resultValue: 'test-value',
      isError: true,
      isBlocked: true,
      toolHasBeenCalled: true,
      toolLatencySecs: 1,
      errorType: 'test-value',
      rawErrorMessage: 'test-value',
      dynamicVariableUpdates: [
        {
          variableName: 'test-value',
          oldValue: 'test-value',
          newValue: 'test-value',
          updatedAt: 1,
          toolName: 'test-value',
          toolRequestId: 'test-value',
        },
      ],
      type: 'workflow',
      result: {
        steps: [
          { stepLatencySecs: 1, edgeId: 'test-value', targetNodeId: 'test-value', type: 'edge' },
        ],
      },
    } as never;
    const wire =
      conversationHistoryTranscriptWorkflowToolsResultCommonModelOutputRequest.jsonOrThrow(value);
    const roundTripped =
      conversationHistoryTranscriptWorkflowToolsResultCommonModelOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit isBlocked', () => {
    const value = {
      requestId: 'test-value',
      toolName: 'test-value',
      toolId: 'test-value',
      resultValue: 'test-value',
      isError: true,
      toolHasBeenCalled: true,
      toolLatencySecs: 1,
      errorType: 'test-value',
      rawErrorMessage: 'test-value',
      dynamicVariableUpdates: [
        {
          variableName: 'test-value',
          oldValue: 'test-value',
          newValue: 'test-value',
          updatedAt: 1,
          toolName: 'test-value',
          toolRequestId: 'test-value',
        },
      ],
      type: 'workflow',
      result: {
        steps: [
          { stepLatencySecs: 1, edgeId: 'test-value', targetNodeId: 'test-value', type: 'edge' },
        ],
      },
    } as never;
    const wire =
      conversationHistoryTranscriptWorkflowToolsResultCommonModelOutputRequest.jsonOrThrow(value);
    const roundTripped =
      conversationHistoryTranscriptWorkflowToolsResultCommonModelOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit toolLatencySecs', () => {
    const value = {
      requestId: 'test-value',
      toolName: 'test-value',
      toolId: 'test-value',
      resultValue: 'test-value',
      isError: true,
      isBlocked: true,
      toolHasBeenCalled: true,
      errorType: 'test-value',
      rawErrorMessage: 'test-value',
      dynamicVariableUpdates: [
        {
          variableName: 'test-value',
          oldValue: 'test-value',
          newValue: 'test-value',
          updatedAt: 1,
          toolName: 'test-value',
          toolRequestId: 'test-value',
        },
      ],
      type: 'workflow',
      result: {
        steps: [
          { stepLatencySecs: 1, edgeId: 'test-value', targetNodeId: 'test-value', type: 'edge' },
        ],
      },
    } as never;
    const wire =
      conversationHistoryTranscriptWorkflowToolsResultCommonModelOutputRequest.jsonOrThrow(value);
    const roundTripped =
      conversationHistoryTranscriptWorkflowToolsResultCommonModelOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit errorType', () => {
    const value = {
      requestId: 'test-value',
      toolName: 'test-value',
      toolId: 'test-value',
      resultValue: 'test-value',
      isError: true,
      isBlocked: true,
      toolHasBeenCalled: true,
      toolLatencySecs: 1,
      rawErrorMessage: 'test-value',
      dynamicVariableUpdates: [
        {
          variableName: 'test-value',
          oldValue: 'test-value',
          newValue: 'test-value',
          updatedAt: 1,
          toolName: 'test-value',
          toolRequestId: 'test-value',
        },
      ],
      type: 'workflow',
      result: {
        steps: [
          { stepLatencySecs: 1, edgeId: 'test-value', targetNodeId: 'test-value', type: 'edge' },
        ],
      },
    } as never;
    const wire =
      conversationHistoryTranscriptWorkflowToolsResultCommonModelOutputRequest.jsonOrThrow(value);
    const roundTripped =
      conversationHistoryTranscriptWorkflowToolsResultCommonModelOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit rawErrorMessage', () => {
    const value = {
      requestId: 'test-value',
      toolName: 'test-value',
      toolId: 'test-value',
      resultValue: 'test-value',
      isError: true,
      isBlocked: true,
      toolHasBeenCalled: true,
      toolLatencySecs: 1,
      errorType: 'test-value',
      dynamicVariableUpdates: [
        {
          variableName: 'test-value',
          oldValue: 'test-value',
          newValue: 'test-value',
          updatedAt: 1,
          toolName: 'test-value',
          toolRequestId: 'test-value',
        },
      ],
      type: 'workflow',
      result: {
        steps: [
          { stepLatencySecs: 1, edgeId: 'test-value', targetNodeId: 'test-value', type: 'edge' },
        ],
      },
    } as never;
    const wire =
      conversationHistoryTranscriptWorkflowToolsResultCommonModelOutputRequest.jsonOrThrow(value);
    const roundTripped =
      conversationHistoryTranscriptWorkflowToolsResultCommonModelOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit dynamicVariableUpdates', () => {
    const value = {
      requestId: 'test-value',
      toolName: 'test-value',
      toolId: 'test-value',
      resultValue: 'test-value',
      isError: true,
      isBlocked: true,
      toolHasBeenCalled: true,
      toolLatencySecs: 1,
      errorType: 'test-value',
      rawErrorMessage: 'test-value',
      type: 'workflow',
      result: {
        steps: [
          { stepLatencySecs: 1, edgeId: 'test-value', targetNodeId: 'test-value', type: 'edge' },
        ],
      },
    } as never;
    const wire =
      conversationHistoryTranscriptWorkflowToolsResultCommonModelOutputRequest.jsonOrThrow(value);
    const roundTripped =
      conversationHistoryTranscriptWorkflowToolsResultCommonModelOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit result', () => {
    const value = {
      requestId: 'test-value',
      toolName: 'test-value',
      toolId: 'test-value',
      resultValue: 'test-value',
      isError: true,
      isBlocked: true,
      toolHasBeenCalled: true,
      toolLatencySecs: 1,
      errorType: 'test-value',
      rawErrorMessage: 'test-value',
      dynamicVariableUpdates: [
        {
          variableName: 'test-value',
          oldValue: 'test-value',
          newValue: 'test-value',
          updatedAt: 1,
          toolName: 'test-value',
          toolRequestId: 'test-value',
        },
      ],
      type: 'workflow',
    } as never;
    const wire =
      conversationHistoryTranscriptWorkflowToolsResultCommonModelOutputRequest.jsonOrThrow(value);
    const roundTripped =
      conversationHistoryTranscriptWorkflowToolsResultCommonModelOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string requestId', () => {
    const value = {
      requestId: 42,
      toolName: 'test-value',
      toolId: 'test-value',
      resultValue: 'test-value',
      isError: true,
      isBlocked: true,
      toolHasBeenCalled: true,
      toolLatencySecs: 1,
      errorType: 'test-value',
      rawErrorMessage: 'test-value',
      dynamicVariableUpdates: [
        {
          variableName: 'test-value',
          oldValue: 'test-value',
          newValue: 'test-value',
          updatedAt: 1,
          toolName: 'test-value',
          toolRequestId: 'test-value',
        },
      ],
      type: 'workflow',
      result: {
        steps: [
          { stepLatencySecs: 1, edgeId: 'test-value', targetNodeId: 'test-value', type: 'edge' },
        ],
      },
    } as unknown;
    expect(() =>
      conversationHistoryTranscriptWorkflowToolsResultCommonModelOutputRequest.jsonOrThrow(value),
    ).toThrow();
  });
});
