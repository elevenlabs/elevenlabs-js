import { describe, it, expect } from '@jest/globals';
import {
  toolExecutionResponseModel,
  toolExecutionResponseModelRequest,
  toolExecutionResponseModelResponse,
} from '../../../../src/api/types/ToolExecutionResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ToolExecutionResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      toolId: 'test-value',
      toolRequestId: 'test-value',
      conversationId: 'test-value',
      agentId: 'test-value',
      branchId: 'test-value',
      timestamp: 1,
      latencySecs: 1,
      isError: true,
      requestPayload: 'test-value',
      responsePayload: 'test-value',
      errorMessage: 'test-value',
      errorType: 'test-value',
      id: 'test-value',
      toolCallDetails: {
        method: 'test-value',
        url: 'test-value',
        headers: { key: 'test-value' },
        pathParams: { key: 'test-value' },
        queryParams: { key: 'test-value' },
        body: 'test-value',
        type: 'webhook',
      },
    } as never;
    const wire = toolExecutionResponseModelRequest.jsonOrThrow(value);
    const roundTripped = toolExecutionResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit branchId', () => {
    const value = {
      toolId: 'test-value',
      toolRequestId: 'test-value',
      conversationId: 'test-value',
      agentId: 'test-value',
      timestamp: 1,
      latencySecs: 1,
      isError: true,
      requestPayload: 'test-value',
      responsePayload: 'test-value',
      errorMessage: 'test-value',
      errorType: 'test-value',
      id: 'test-value',
      toolCallDetails: {
        method: 'test-value',
        url: 'test-value',
        headers: { key: 'test-value' },
        pathParams: { key: 'test-value' },
        queryParams: { key: 'test-value' },
        body: 'test-value',
        type: 'webhook',
      },
    } as never;
    const wire = toolExecutionResponseModelRequest.jsonOrThrow(value);
    const roundTripped = toolExecutionResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit isError', () => {
    const value = {
      toolId: 'test-value',
      toolRequestId: 'test-value',
      conversationId: 'test-value',
      agentId: 'test-value',
      branchId: 'test-value',
      timestamp: 1,
      latencySecs: 1,
      requestPayload: 'test-value',
      responsePayload: 'test-value',
      errorMessage: 'test-value',
      errorType: 'test-value',
      id: 'test-value',
      toolCallDetails: {
        method: 'test-value',
        url: 'test-value',
        headers: { key: 'test-value' },
        pathParams: { key: 'test-value' },
        queryParams: { key: 'test-value' },
        body: 'test-value',
        type: 'webhook',
      },
    } as never;
    const wire = toolExecutionResponseModelRequest.jsonOrThrow(value);
    const roundTripped = toolExecutionResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit requestPayload', () => {
    const value = {
      toolId: 'test-value',
      toolRequestId: 'test-value',
      conversationId: 'test-value',
      agentId: 'test-value',
      branchId: 'test-value',
      timestamp: 1,
      latencySecs: 1,
      isError: true,
      responsePayload: 'test-value',
      errorMessage: 'test-value',
      errorType: 'test-value',
      id: 'test-value',
      toolCallDetails: {
        method: 'test-value',
        url: 'test-value',
        headers: { key: 'test-value' },
        pathParams: { key: 'test-value' },
        queryParams: { key: 'test-value' },
        body: 'test-value',
        type: 'webhook',
      },
    } as never;
    const wire = toolExecutionResponseModelRequest.jsonOrThrow(value);
    const roundTripped = toolExecutionResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit responsePayload', () => {
    const value = {
      toolId: 'test-value',
      toolRequestId: 'test-value',
      conversationId: 'test-value',
      agentId: 'test-value',
      branchId: 'test-value',
      timestamp: 1,
      latencySecs: 1,
      isError: true,
      requestPayload: 'test-value',
      errorMessage: 'test-value',
      errorType: 'test-value',
      id: 'test-value',
      toolCallDetails: {
        method: 'test-value',
        url: 'test-value',
        headers: { key: 'test-value' },
        pathParams: { key: 'test-value' },
        queryParams: { key: 'test-value' },
        body: 'test-value',
        type: 'webhook',
      },
    } as never;
    const wire = toolExecutionResponseModelRequest.jsonOrThrow(value);
    const roundTripped = toolExecutionResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit errorMessage', () => {
    const value = {
      toolId: 'test-value',
      toolRequestId: 'test-value',
      conversationId: 'test-value',
      agentId: 'test-value',
      branchId: 'test-value',
      timestamp: 1,
      latencySecs: 1,
      isError: true,
      requestPayload: 'test-value',
      responsePayload: 'test-value',
      errorType: 'test-value',
      id: 'test-value',
      toolCallDetails: {
        method: 'test-value',
        url: 'test-value',
        headers: { key: 'test-value' },
        pathParams: { key: 'test-value' },
        queryParams: { key: 'test-value' },
        body: 'test-value',
        type: 'webhook',
      },
    } as never;
    const wire = toolExecutionResponseModelRequest.jsonOrThrow(value);
    const roundTripped = toolExecutionResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit errorType', () => {
    const value = {
      toolId: 'test-value',
      toolRequestId: 'test-value',
      conversationId: 'test-value',
      agentId: 'test-value',
      branchId: 'test-value',
      timestamp: 1,
      latencySecs: 1,
      isError: true,
      requestPayload: 'test-value',
      responsePayload: 'test-value',
      errorMessage: 'test-value',
      id: 'test-value',
      toolCallDetails: {
        method: 'test-value',
        url: 'test-value',
        headers: { key: 'test-value' },
        pathParams: { key: 'test-value' },
        queryParams: { key: 'test-value' },
        body: 'test-value',
        type: 'webhook',
      },
    } as never;
    const wire = toolExecutionResponseModelRequest.jsonOrThrow(value);
    const roundTripped = toolExecutionResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit toolCallDetails', () => {
    const value = {
      toolId: 'test-value',
      toolRequestId: 'test-value',
      conversationId: 'test-value',
      agentId: 'test-value',
      branchId: 'test-value',
      timestamp: 1,
      latencySecs: 1,
      isError: true,
      requestPayload: 'test-value',
      responsePayload: 'test-value',
      errorMessage: 'test-value',
      errorType: 'test-value',
      id: 'test-value',
    } as never;
    const wire = toolExecutionResponseModelRequest.jsonOrThrow(value);
    const roundTripped = toolExecutionResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string toolId', () => {
    const value = {
      toolId: 42,
      toolRequestId: 'test-value',
      conversationId: 'test-value',
      agentId: 'test-value',
      branchId: 'test-value',
      timestamp: 1,
      latencySecs: 1,
      isError: true,
      requestPayload: 'test-value',
      responsePayload: 'test-value',
      errorMessage: 'test-value',
      errorType: 'test-value',
      id: 'test-value',
      toolCallDetails: {
        method: 'test-value',
        url: 'test-value',
        headers: { key: 'test-value' },
        pathParams: { key: 'test-value' },
        queryParams: { key: 'test-value' },
        body: 'test-value',
        type: 'webhook',
      },
    } as unknown;
    expect(() => toolExecutionResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
