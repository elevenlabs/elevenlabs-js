import { describe, it, expect } from '@jest/globals';
import {
  transferToAgentToolConfigOutput,
  transferToAgentToolConfigOutputRequest,
  transferToAgentToolConfigOutputResponse,
} from '../../../../src/api/types/TransferToAgentToolConfigOutput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TransferToAgentToolConfigOutput', () => {
  it('round-trips fully populated', () => {
    const value = {
      transfers: [
        {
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
        },
      ],
    } as never;
    const wire = transferToAgentToolConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = transferToAgentToolConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
