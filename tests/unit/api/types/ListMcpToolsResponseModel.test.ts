import { describe, it, expect } from '@jest/globals';
import {
  listMcpToolsResponseModel,
  listMcpToolsResponseModelRequest,
  listMcpToolsResponseModelResponse,
} from '../../../../src/api/types/ListMcpToolsResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ListMcpToolsResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      success: true,
      tools: [
        {
          name: 'test-value',
          title: 'test-value',
          description: 'test-value',
          inputSchema: { key: {} },
          execution: {},
          outputSchema: { key: {} },
          icons: [{ src: 'test-value', mimeType: 'test-value', sizes: ['test-value'] }],
          annotations: {
            title: 'test-value',
            readOnlyHint: true,
            destructiveHint: true,
            idempotentHint: true,
            openWorldHint: true,
          },
          meta: { key: {} },
        },
      ],
      toolApprovalStatuses: [
        {
          toolId: 'test-value',
          state: 'up_to_date',
          approvalPolicy: 'auto_approved',
          approvedDefinition: { description: 'test-value', inputSchema: { key: {} } },
        },
      ],
      errorMessage: 'test-value',
    } as never;
    const wire = listMcpToolsResponseModelRequest.jsonOrThrow(value);
    const roundTripped = listMcpToolsResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit toolApprovalStatuses', () => {
    const value = {
      success: true,
      tools: [
        {
          name: 'test-value',
          title: 'test-value',
          description: 'test-value',
          inputSchema: { key: {} },
          execution: {},
          outputSchema: { key: {} },
          icons: [{ src: 'test-value', mimeType: 'test-value', sizes: ['test-value'] }],
          annotations: {
            title: 'test-value',
            readOnlyHint: true,
            destructiveHint: true,
            idempotentHint: true,
            openWorldHint: true,
          },
          meta: { key: {} },
        },
      ],
      errorMessage: 'test-value',
    } as never;
    const wire = listMcpToolsResponseModelRequest.jsonOrThrow(value);
    const roundTripped = listMcpToolsResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit errorMessage', () => {
    const value = {
      success: true,
      tools: [
        {
          name: 'test-value',
          title: 'test-value',
          description: 'test-value',
          inputSchema: { key: {} },
          execution: {},
          outputSchema: { key: {} },
          icons: [{ src: 'test-value', mimeType: 'test-value', sizes: ['test-value'] }],
          annotations: {
            title: 'test-value',
            readOnlyHint: true,
            destructiveHint: true,
            idempotentHint: true,
            openWorldHint: true,
          },
          meta: { key: {} },
        },
      ],
      toolApprovalStatuses: [
        {
          toolId: 'test-value',
          state: 'up_to_date',
          approvalPolicy: 'auto_approved',
          approvedDefinition: { description: 'test-value', inputSchema: { key: {} } },
        },
      ],
    } as never;
    const wire = listMcpToolsResponseModelRequest.jsonOrThrow(value);
    const roundTripped = listMcpToolsResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
