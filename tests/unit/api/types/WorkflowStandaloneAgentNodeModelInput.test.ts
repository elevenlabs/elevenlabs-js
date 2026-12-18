import { describe, it, expect } from '@jest/globals';
import {
  workflowStandaloneAgentNodeModelInput,
  workflowStandaloneAgentNodeModelInputRequest,
  workflowStandaloneAgentNodeModelInputResponse,
} from '../../../../src/api/types/WorkflowStandaloneAgentNodeModelInput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WorkflowStandaloneAgentNodeModelInput', () => {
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
    const wire = workflowStandaloneAgentNodeModelInputRequest.jsonOrThrow(value);
    const roundTripped = workflowStandaloneAgentNodeModelInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit label', () => {
    const value = {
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
    const wire = workflowStandaloneAgentNodeModelInputRequest.jsonOrThrow(value);
    const roundTripped = workflowStandaloneAgentNodeModelInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit position', () => {
    const value = {
      label: 'test-value',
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
    const wire = workflowStandaloneAgentNodeModelInputRequest.jsonOrThrow(value);
    const roundTripped = workflowStandaloneAgentNodeModelInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit edgeOrder', () => {
    const value = {
      label: 'test-value',
      position: { x: 1, y: 1 },
      agentId: 'test-value',
      branchId: 'test-value',
      nodeId: 'test-value',
      delayMs: 1,
      transferMessage: 'test-value',
      enableTransferredAgentFirstMessage: true,
      preserveClientTtsOverrides: true,
      preserveVoiceSettings: true,
    } as never;
    const wire = workflowStandaloneAgentNodeModelInputRequest.jsonOrThrow(value);
    const roundTripped = workflowStandaloneAgentNodeModelInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit agentId', () => {
    const value = {
      label: 'test-value',
      position: { x: 1, y: 1 },
      edgeOrder: ['test-value'],
      branchId: 'test-value',
      nodeId: 'test-value',
      delayMs: 1,
      transferMessage: 'test-value',
      enableTransferredAgentFirstMessage: true,
      preserveClientTtsOverrides: true,
      preserveVoiceSettings: true,
    } as never;
    const wire = workflowStandaloneAgentNodeModelInputRequest.jsonOrThrow(value);
    const roundTripped = workflowStandaloneAgentNodeModelInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit branchId', () => {
    const value = {
      label: 'test-value',
      position: { x: 1, y: 1 },
      edgeOrder: ['test-value'],
      agentId: 'test-value',
      nodeId: 'test-value',
      delayMs: 1,
      transferMessage: 'test-value',
      enableTransferredAgentFirstMessage: true,
      preserveClientTtsOverrides: true,
      preserveVoiceSettings: true,
    } as never;
    const wire = workflowStandaloneAgentNodeModelInputRequest.jsonOrThrow(value);
    const roundTripped = workflowStandaloneAgentNodeModelInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit nodeId', () => {
    const value = {
      label: 'test-value',
      position: { x: 1, y: 1 },
      edgeOrder: ['test-value'],
      agentId: 'test-value',
      branchId: 'test-value',
      delayMs: 1,
      transferMessage: 'test-value',
      enableTransferredAgentFirstMessage: true,
      preserveClientTtsOverrides: true,
      preserveVoiceSettings: true,
    } as never;
    const wire = workflowStandaloneAgentNodeModelInputRequest.jsonOrThrow(value);
    const roundTripped = workflowStandaloneAgentNodeModelInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit delayMs', () => {
    const value = {
      label: 'test-value',
      position: { x: 1, y: 1 },
      edgeOrder: ['test-value'],
      agentId: 'test-value',
      branchId: 'test-value',
      nodeId: 'test-value',
      transferMessage: 'test-value',
      enableTransferredAgentFirstMessage: true,
      preserveClientTtsOverrides: true,
      preserveVoiceSettings: true,
    } as never;
    const wire = workflowStandaloneAgentNodeModelInputRequest.jsonOrThrow(value);
    const roundTripped = workflowStandaloneAgentNodeModelInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit transferMessage', () => {
    const value = {
      label: 'test-value',
      position: { x: 1, y: 1 },
      edgeOrder: ['test-value'],
      agentId: 'test-value',
      branchId: 'test-value',
      nodeId: 'test-value',
      delayMs: 1,
      enableTransferredAgentFirstMessage: true,
      preserveClientTtsOverrides: true,
      preserveVoiceSettings: true,
    } as never;
    const wire = workflowStandaloneAgentNodeModelInputRequest.jsonOrThrow(value);
    const roundTripped = workflowStandaloneAgentNodeModelInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit enableTransferredAgentFirstMessage', () => {
    const value = {
      label: 'test-value',
      position: { x: 1, y: 1 },
      edgeOrder: ['test-value'],
      agentId: 'test-value',
      branchId: 'test-value',
      nodeId: 'test-value',
      delayMs: 1,
      transferMessage: 'test-value',
      preserveClientTtsOverrides: true,
      preserveVoiceSettings: true,
    } as never;
    const wire = workflowStandaloneAgentNodeModelInputRequest.jsonOrThrow(value);
    const roundTripped = workflowStandaloneAgentNodeModelInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit preserveClientTtsOverrides', () => {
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
      preserveVoiceSettings: true,
    } as never;
    const wire = workflowStandaloneAgentNodeModelInputRequest.jsonOrThrow(value);
    const roundTripped = workflowStandaloneAgentNodeModelInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit preserveVoiceSettings', () => {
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
    } as never;
    const wire = workflowStandaloneAgentNodeModelInputRequest.jsonOrThrow(value);
    const roundTripped = workflowStandaloneAgentNodeModelInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
