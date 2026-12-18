import { describe, it, expect } from '@jest/globals';
import {
  agentTransferOutput,
  agentTransferOutputRequest,
  agentTransferOutputResponse,
} from '../../../../src/api/types/AgentTransferOutput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AgentTransferOutput', () => {
  it('round-trips fully populated', () => {
    const value = {
      agentId: 'test-value',
      branchId: 'test-value',
      nodeId: 'test-value',
      condition: 'test-value',
      delayMs: 1,
      transferMessage: 'test-value',
      enableTransferredAgentFirstMessage: true,
      isWorkflowNodeTransfer: true,
      preserveClientTtsOverrides: true,
      preserveVoiceSettings: true,
    } as never;
    const wire = agentTransferOutputRequest.jsonOrThrow(value);
    const roundTripped = agentTransferOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit agentId', () => {
    const value = {
      branchId: 'test-value',
      nodeId: 'test-value',
      condition: 'test-value',
      delayMs: 1,
      transferMessage: 'test-value',
      enableTransferredAgentFirstMessage: true,
      isWorkflowNodeTransfer: true,
      preserveClientTtsOverrides: true,
      preserveVoiceSettings: true,
    } as never;
    const wire = agentTransferOutputRequest.jsonOrThrow(value);
    const roundTripped = agentTransferOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit branchId', () => {
    const value = {
      agentId: 'test-value',
      nodeId: 'test-value',
      condition: 'test-value',
      delayMs: 1,
      transferMessage: 'test-value',
      enableTransferredAgentFirstMessage: true,
      isWorkflowNodeTransfer: true,
      preserveClientTtsOverrides: true,
      preserveVoiceSettings: true,
    } as never;
    const wire = agentTransferOutputRequest.jsonOrThrow(value);
    const roundTripped = agentTransferOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit nodeId', () => {
    const value = {
      agentId: 'test-value',
      branchId: 'test-value',
      condition: 'test-value',
      delayMs: 1,
      transferMessage: 'test-value',
      enableTransferredAgentFirstMessage: true,
      isWorkflowNodeTransfer: true,
      preserveClientTtsOverrides: true,
      preserveVoiceSettings: true,
    } as never;
    const wire = agentTransferOutputRequest.jsonOrThrow(value);
    const roundTripped = agentTransferOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit delayMs', () => {
    const value = {
      agentId: 'test-value',
      branchId: 'test-value',
      nodeId: 'test-value',
      condition: 'test-value',
      transferMessage: 'test-value',
      enableTransferredAgentFirstMessage: true,
      isWorkflowNodeTransfer: true,
      preserveClientTtsOverrides: true,
      preserveVoiceSettings: true,
    } as never;
    const wire = agentTransferOutputRequest.jsonOrThrow(value);
    const roundTripped = agentTransferOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit transferMessage', () => {
    const value = {
      agentId: 'test-value',
      branchId: 'test-value',
      nodeId: 'test-value',
      condition: 'test-value',
      delayMs: 1,
      enableTransferredAgentFirstMessage: true,
      isWorkflowNodeTransfer: true,
      preserveClientTtsOverrides: true,
      preserveVoiceSettings: true,
    } as never;
    const wire = agentTransferOutputRequest.jsonOrThrow(value);
    const roundTripped = agentTransferOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit enableTransferredAgentFirstMessage', () => {
    const value = {
      agentId: 'test-value',
      branchId: 'test-value',
      nodeId: 'test-value',
      condition: 'test-value',
      delayMs: 1,
      transferMessage: 'test-value',
      isWorkflowNodeTransfer: true,
      preserveClientTtsOverrides: true,
      preserveVoiceSettings: true,
    } as never;
    const wire = agentTransferOutputRequest.jsonOrThrow(value);
    const roundTripped = agentTransferOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit isWorkflowNodeTransfer', () => {
    const value = {
      agentId: 'test-value',
      branchId: 'test-value',
      nodeId: 'test-value',
      condition: 'test-value',
      delayMs: 1,
      transferMessage: 'test-value',
      enableTransferredAgentFirstMessage: true,
      preserveClientTtsOverrides: true,
      preserveVoiceSettings: true,
    } as never;
    const wire = agentTransferOutputRequest.jsonOrThrow(value);
    const roundTripped = agentTransferOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit preserveClientTtsOverrides', () => {
    const value = {
      agentId: 'test-value',
      branchId: 'test-value',
      nodeId: 'test-value',
      condition: 'test-value',
      delayMs: 1,
      transferMessage: 'test-value',
      enableTransferredAgentFirstMessage: true,
      isWorkflowNodeTransfer: true,
      preserveVoiceSettings: true,
    } as never;
    const wire = agentTransferOutputRequest.jsonOrThrow(value);
    const roundTripped = agentTransferOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit preserveVoiceSettings', () => {
    const value = {
      agentId: 'test-value',
      branchId: 'test-value',
      nodeId: 'test-value',
      condition: 'test-value',
      delayMs: 1,
      transferMessage: 'test-value',
      enableTransferredAgentFirstMessage: true,
      isWorkflowNodeTransfer: true,
      preserveClientTtsOverrides: true,
    } as never;
    const wire = agentTransferOutputRequest.jsonOrThrow(value);
    const roundTripped = agentTransferOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string condition', () => {
    const value = {
      agentId: 'test-value',
      branchId: 'test-value',
      nodeId: 'test-value',
      condition: 42,
      delayMs: 1,
      transferMessage: 'test-value',
      enableTransferredAgentFirstMessage: true,
      isWorkflowNodeTransfer: true,
      preserveClientTtsOverrides: true,
      preserveVoiceSettings: true,
    } as unknown;
    expect(() => agentTransferOutputRequest.jsonOrThrow(value)).toThrow();
  });
});
