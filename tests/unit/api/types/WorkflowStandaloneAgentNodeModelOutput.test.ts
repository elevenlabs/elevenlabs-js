import { describe, it, expect } from '@jest/globals';
import {
  workflowStandaloneAgentNodeModelOutput,
  workflowStandaloneAgentNodeModelOutputRequest,
  workflowStandaloneAgentNodeModelOutputResponse,
} from '../../../../src/api/types/WorkflowStandaloneAgentNodeModelOutput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WorkflowStandaloneAgentNodeModelOutput', () => {
  it('round-trips fully populated', () => {
    const value = {
      label: 'test-value',
      position: { x: 1, y: 1 },
      edgeOrder: ['test-value'],
      agentId: 'test-value',
      branchId: 'test-value',
      nodeId: 'test-value',
      delayMs: 1,
      transferMessage: 'test-value',
      enableTransferredAgentFirstMessage: true,
      preserveClientTtsOverrides: true,
      preserveVoiceSettings: true,
    } as never;
    const wire = workflowStandaloneAgentNodeModelOutputRequest.jsonOrThrow(value);
    const roundTripped = workflowStandaloneAgentNodeModelOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric delayMs', () => {
    const value = {
      label: 'test-value',
      position: { x: 1, y: 1 },
      edgeOrder: ['test-value'],
      agentId: 'test-value',
      branchId: 'test-value',
      nodeId: 'test-value',
      delayMs: 'not-a-number',
      transferMessage: 'test-value',
      enableTransferredAgentFirstMessage: true,
      preserveClientTtsOverrides: true,
      preserveVoiceSettings: true,
    } as unknown;
    expect(() => workflowStandaloneAgentNodeModelOutputRequest.jsonOrThrow(value)).toThrow();
  });
});
