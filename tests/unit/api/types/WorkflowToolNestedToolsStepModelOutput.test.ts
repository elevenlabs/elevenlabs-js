import { describe, it, expect } from '@jest/globals';
import {
  workflowToolNestedToolsStepModelOutput,
  workflowToolNestedToolsStepModelOutputRequest,
  workflowToolNestedToolsStepModelOutputResponse,
} from '../../../../src/api/types/WorkflowToolNestedToolsStepModelOutput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WorkflowToolNestedToolsStepModelOutput', () => {
  it('round-trips fully populated', () => {
    const value = {
      stepLatencySecs: 1,
      nodeId: 'test-value',
      requests: [
        {
          type: 'system',
          requestId: 'test-value',
          toolName: 'test-value',
          toolId: 'test-value',
          paramsAsJson: 'test-value',
          toolHasBeenCalled: true,
          toolDetails: {
            method: 'test-value',
            url: 'test-value',
            headers: { key: 'test-value' },
            pathParams: { key: 'test-value' },
            queryParams: { key: 'test-value' },
            body: 'test-value',
            type: 'webhook',
          },
        },
      ],
      results: [
        {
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
        },
      ],
      isSuccessful: true,
    } as never;
    const wire = workflowToolNestedToolsStepModelOutputRequest.jsonOrThrow(value);
    const roundTripped = workflowToolNestedToolsStepModelOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric stepLatencySecs', () => {
    const value = {
      stepLatencySecs: 'not-a-number',
      nodeId: 'test-value',
      requests: [
        {
          type: 'system',
          requestId: 'test-value',
          toolName: 'test-value',
          toolId: 'test-value',
          paramsAsJson: 'test-value',
          toolHasBeenCalled: true,
          toolDetails: {
            method: 'test-value',
            url: 'test-value',
            headers: { key: 'test-value' },
            pathParams: { key: 'test-value' },
            queryParams: { key: 'test-value' },
            body: 'test-value',
            type: 'webhook',
          },
        },
      ],
      results: [
        {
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
        },
      ],
      isSuccessful: true,
    } as unknown;
    expect(() => workflowToolNestedToolsStepModelOutputRequest.jsonOrThrow(value)).toThrow();
  });
});
