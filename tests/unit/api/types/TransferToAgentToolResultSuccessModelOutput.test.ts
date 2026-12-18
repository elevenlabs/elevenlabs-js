import { describe, it, expect } from '@jest/globals';
import {
  transferToAgentToolResultSuccessModelOutput,
  transferToAgentToolResultSuccessModelOutputRequest,
  transferToAgentToolResultSuccessModelOutputResponse,
} from '../../../../src/api/types/TransferToAgentToolResultSuccessModelOutput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TransferToAgentToolResultSuccessModelOutput', () => {
  it('round-trips fully populated', () => {
    const value = {
      status: 'success',
      fromAgent: 'test-value',
      toAgent: 'test-value',
      toNode: 'test-value',
      condition: 'test-value',
      delayMs: 1,
      transferMessage: 'test-value',
      enableTransferredAgentFirstMessage: true,
      branchInfo: { branchReason: 'configured', branchId: 'test-value' },
      preserveClientTtsOverrides: true,
      preserveVoiceSettings: true,
    } as never;
    const wire = transferToAgentToolResultSuccessModelOutputRequest.jsonOrThrow(value);
    const roundTripped = transferToAgentToolResultSuccessModelOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit status', () => {
    const value = {
      fromAgent: 'test-value',
      toAgent: 'test-value',
      toNode: 'test-value',
      condition: 'test-value',
      delayMs: 1,
      transferMessage: 'test-value',
      enableTransferredAgentFirstMessage: true,
      branchInfo: { branchReason: 'configured', branchId: 'test-value' },
      preserveClientTtsOverrides: true,
      preserveVoiceSettings: true,
    } as never;
    const wire = transferToAgentToolResultSuccessModelOutputRequest.jsonOrThrow(value);
    const roundTripped = transferToAgentToolResultSuccessModelOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit toNode', () => {
    const value = {
      status: 'success',
      fromAgent: 'test-value',
      toAgent: 'test-value',
      condition: 'test-value',
      delayMs: 1,
      transferMessage: 'test-value',
      enableTransferredAgentFirstMessage: true,
      branchInfo: { branchReason: 'configured', branchId: 'test-value' },
      preserveClientTtsOverrides: true,
      preserveVoiceSettings: true,
    } as never;
    const wire = transferToAgentToolResultSuccessModelOutputRequest.jsonOrThrow(value);
    const roundTripped = transferToAgentToolResultSuccessModelOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit delayMs', () => {
    const value = {
      status: 'success',
      fromAgent: 'test-value',
      toAgent: 'test-value',
      toNode: 'test-value',
      condition: 'test-value',
      transferMessage: 'test-value',
      enableTransferredAgentFirstMessage: true,
      branchInfo: { branchReason: 'configured', branchId: 'test-value' },
      preserveClientTtsOverrides: true,
      preserveVoiceSettings: true,
    } as never;
    const wire = transferToAgentToolResultSuccessModelOutputRequest.jsonOrThrow(value);
    const roundTripped = transferToAgentToolResultSuccessModelOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit transferMessage', () => {
    const value = {
      status: 'success',
      fromAgent: 'test-value',
      toAgent: 'test-value',
      toNode: 'test-value',
      condition: 'test-value',
      delayMs: 1,
      enableTransferredAgentFirstMessage: true,
      branchInfo: { branchReason: 'configured', branchId: 'test-value' },
      preserveClientTtsOverrides: true,
      preserveVoiceSettings: true,
    } as never;
    const wire = transferToAgentToolResultSuccessModelOutputRequest.jsonOrThrow(value);
    const roundTripped = transferToAgentToolResultSuccessModelOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit enableTransferredAgentFirstMessage', () => {
    const value = {
      status: 'success',
      fromAgent: 'test-value',
      toAgent: 'test-value',
      toNode: 'test-value',
      condition: 'test-value',
      delayMs: 1,
      transferMessage: 'test-value',
      branchInfo: { branchReason: 'configured', branchId: 'test-value' },
      preserveClientTtsOverrides: true,
      preserveVoiceSettings: true,
    } as never;
    const wire = transferToAgentToolResultSuccessModelOutputRequest.jsonOrThrow(value);
    const roundTripped = transferToAgentToolResultSuccessModelOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit branchInfo', () => {
    const value = {
      status: 'success',
      fromAgent: 'test-value',
      toAgent: 'test-value',
      toNode: 'test-value',
      condition: 'test-value',
      delayMs: 1,
      transferMessage: 'test-value',
      enableTransferredAgentFirstMessage: true,
      preserveClientTtsOverrides: true,
      preserveVoiceSettings: true,
    } as never;
    const wire = transferToAgentToolResultSuccessModelOutputRequest.jsonOrThrow(value);
    const roundTripped = transferToAgentToolResultSuccessModelOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit preserveClientTtsOverrides', () => {
    const value = {
      status: 'success',
      fromAgent: 'test-value',
      toAgent: 'test-value',
      toNode: 'test-value',
      condition: 'test-value',
      delayMs: 1,
      transferMessage: 'test-value',
      enableTransferredAgentFirstMessage: true,
      branchInfo: { branchReason: 'configured', branchId: 'test-value' },
      preserveVoiceSettings: true,
    } as never;
    const wire = transferToAgentToolResultSuccessModelOutputRequest.jsonOrThrow(value);
    const roundTripped = transferToAgentToolResultSuccessModelOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit preserveVoiceSettings', () => {
    const value = {
      status: 'success',
      fromAgent: 'test-value',
      toAgent: 'test-value',
      toNode: 'test-value',
      condition: 'test-value',
      delayMs: 1,
      transferMessage: 'test-value',
      enableTransferredAgentFirstMessage: true,
      branchInfo: { branchReason: 'configured', branchId: 'test-value' },
      preserveClientTtsOverrides: true,
    } as never;
    const wire = transferToAgentToolResultSuccessModelOutputRequest.jsonOrThrow(value);
    const roundTripped = transferToAgentToolResultSuccessModelOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string fromAgent', () => {
    const value = {
      status: 'success',
      fromAgent: 42,
      toAgent: 'test-value',
      toNode: 'test-value',
      condition: 'test-value',
      delayMs: 1,
      transferMessage: 'test-value',
      enableTransferredAgentFirstMessage: true,
      branchInfo: { branchReason: 'configured', branchId: 'test-value' },
      preserveClientTtsOverrides: true,
      preserveVoiceSettings: true,
    } as unknown;
    expect(() => transferToAgentToolResultSuccessModelOutputRequest.jsonOrThrow(value)).toThrow();
  });
});
