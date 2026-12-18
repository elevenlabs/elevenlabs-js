import { describe, it, expect } from '@jest/globals';
import {
  mcpConnectionStatusMcpConnectionStatus,
  mcpConnectionStatusMcpConnectionStatusRequest,
  mcpConnectionStatusMcpConnectionStatusResponse,
} from '../../../../src/api/types/McpConnectionStatusMcpConnectionStatus';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('McpConnectionStatusMcpConnectionStatus', () => {
  it('round-trips fully populated', () => {
    const value = {
      integrations: [
        {
          integrationId: 'test-value',
          integrationType: 'mcp_server',
          isConnected: true,
          toolCount: 1,
        },
      ],
    } as never;
    const wire = mcpConnectionStatusMcpConnectionStatusRequest.jsonOrThrow(value);
    const roundTripped = mcpConnectionStatusMcpConnectionStatusResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit integrations', () => {
    const value = {} as never;
    const wire = mcpConnectionStatusMcpConnectionStatusRequest.jsonOrThrow(value);
    const roundTripped = mcpConnectionStatusMcpConnectionStatusResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
