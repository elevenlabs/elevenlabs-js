import { describe, it, expect } from '@jest/globals';
import {
  bodyUpdateAgentBranchV1ConvaiAgentsAgentIdBranchesBranchIdPatch,
  bodyUpdateAgentBranchV1ConvaiAgentsAgentIdBranchesBranchIdPatchRequest,
  bodyUpdateAgentBranchV1ConvaiAgentsAgentIdBranchesBranchIdPatchResponse,
} from '../../../../../../../../src/api/resources/agents/resources/branches/types/BodyUpdateAgentBranchV1ConvaiAgentsAgentIdBranchesBranchIdPatch';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyUpdateAgentBranchV1ConvaiAgentsAgentIdBranchesBranchIdPatch', () => {
  it('round-trips fully populated', () => {
    const value = {
      name: 'test-value',
      description: 'test-value',
      isArchived: true,
      protectionStatus: 'writer_perms_required',
      autoRebase: true,
      syncBranchId: 'test-value',
    } as never;
    const wire =
      bodyUpdateAgentBranchV1ConvaiAgentsAgentIdBranchesBranchIdPatchRequest.jsonOrThrow(value);
    const roundTripped =
      bodyUpdateAgentBranchV1ConvaiAgentsAgentIdBranchesBranchIdPatchResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit name', () => {
    const value = {
      description: 'test-value',
      isArchived: true,
      protectionStatus: 'writer_perms_required',
      autoRebase: true,
      syncBranchId: 'test-value',
    } as never;
    const wire =
      bodyUpdateAgentBranchV1ConvaiAgentsAgentIdBranchesBranchIdPatchRequest.jsonOrThrow(value);
    const roundTripped =
      bodyUpdateAgentBranchV1ConvaiAgentsAgentIdBranchesBranchIdPatchResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit description', () => {
    const value = {
      name: 'test-value',
      isArchived: true,
      protectionStatus: 'writer_perms_required',
      autoRebase: true,
      syncBranchId: 'test-value',
    } as never;
    const wire =
      bodyUpdateAgentBranchV1ConvaiAgentsAgentIdBranchesBranchIdPatchRequest.jsonOrThrow(value);
    const roundTripped =
      bodyUpdateAgentBranchV1ConvaiAgentsAgentIdBranchesBranchIdPatchResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit isArchived', () => {
    const value = {
      name: 'test-value',
      description: 'test-value',
      protectionStatus: 'writer_perms_required',
      autoRebase: true,
      syncBranchId: 'test-value',
    } as never;
    const wire =
      bodyUpdateAgentBranchV1ConvaiAgentsAgentIdBranchesBranchIdPatchRequest.jsonOrThrow(value);
    const roundTripped =
      bodyUpdateAgentBranchV1ConvaiAgentsAgentIdBranchesBranchIdPatchResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit protectionStatus', () => {
    const value = {
      name: 'test-value',
      description: 'test-value',
      isArchived: true,
      autoRebase: true,
      syncBranchId: 'test-value',
    } as never;
    const wire =
      bodyUpdateAgentBranchV1ConvaiAgentsAgentIdBranchesBranchIdPatchRequest.jsonOrThrow(value);
    const roundTripped =
      bodyUpdateAgentBranchV1ConvaiAgentsAgentIdBranchesBranchIdPatchResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit autoRebase', () => {
    const value = {
      name: 'test-value',
      description: 'test-value',
      isArchived: true,
      protectionStatus: 'writer_perms_required',
      syncBranchId: 'test-value',
    } as never;
    const wire =
      bodyUpdateAgentBranchV1ConvaiAgentsAgentIdBranchesBranchIdPatchRequest.jsonOrThrow(value);
    const roundTripped =
      bodyUpdateAgentBranchV1ConvaiAgentsAgentIdBranchesBranchIdPatchResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit syncBranchId', () => {
    const value = {
      name: 'test-value',
      description: 'test-value',
      isArchived: true,
      protectionStatus: 'writer_perms_required',
      autoRebase: true,
    } as never;
    const wire =
      bodyUpdateAgentBranchV1ConvaiAgentsAgentIdBranchesBranchIdPatchRequest.jsonOrThrow(value);
    const roundTripped =
      bodyUpdateAgentBranchV1ConvaiAgentsAgentIdBranchesBranchIdPatchResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
