import { describe, it, expect } from '@jest/globals';
import {
  addLeadsRequest,
  addLeadsRequestRequest,
  addLeadsRequestResponse,
} from '../../../../../../../../../../src/api/resources/agents/resources/outboundCampaigns/resources/leads/types/AddLeadsRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AddLeadsRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      recipients: [
        {
          phoneNumber: 'test-value',
          phoneNumbers: ['test-value'],
          whatsappUserId: 'test-value',
          id: 'test-value',
          timezoneOverride: 'test-value',
          conversationInitiationClientData: {
            customLlmExtraBody: { key: {} },
            userId: 'test-value',
            branchId: 'test-value',
            environment: 'test-value',
            startingWorkflowNodeId: 'test-value',
            procedureIds: ['test-value'],
            startProcedureIds: ['test-value'],
            dynamicVariables: { key: {} },
          },
        },
      ],
    } as never;
    const wire = addLeadsRequestRequest.jsonOrThrow(value);
    const roundTripped = addLeadsRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
