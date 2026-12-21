import { describe, it, expect } from '@jest/globals';
import {
  mcpConnectionStatusMcpConnectionStatusIntegrationsItem,
  mcpConnectionStatusMcpConnectionStatusIntegrationsItemRequest,
  mcpConnectionStatusMcpConnectionStatusIntegrationsItemResponse,
} from '../../../../src/api/types/McpConnectionStatusMcpConnectionStatusIntegrationsItem';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('McpConnectionStatusMcpConnectionStatusIntegrationsItem', () => {
  it('round-trips fully populated', () => {
    const value = {
      integrationId: 'test-value',
      integrationType: 'mcp_server',
      isConnected: true,
      toolCount: 1,
    } as never;
    const wire = mcpConnectionStatusMcpConnectionStatusIntegrationsItemRequest.jsonOrThrow(value);
    const roundTripped =
      mcpConnectionStatusMcpConnectionStatusIntegrationsItemResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit toolCount', () => {
    const value = {
      integrationId: 'test-value',
      integrationType: 'mcp_server',
      isConnected: true,
    } as never;
    const wire = mcpConnectionStatusMcpConnectionStatusIntegrationsItemRequest.jsonOrThrow(value);
    const roundTripped =
      mcpConnectionStatusMcpConnectionStatusIntegrationsItemResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string integrationId', () => {
    const value = {
      integrationId: 42,
      integrationType: 'mcp_server',
      isConnected: true,
      toolCount: 1,
    } as unknown;
    expect(() =>
      mcpConnectionStatusMcpConnectionStatusIntegrationsItemRequest.jsonOrThrow(value),
    ).toThrow();
  });
});
