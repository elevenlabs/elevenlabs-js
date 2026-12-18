import { describe, it, expect } from '@jest/globals';
import {
  workflowPhoneNumberNodeModelOutput,
  workflowPhoneNumberNodeModelOutputRequest,
  workflowPhoneNumberNodeModelOutputResponse,
} from '../../../../src/api/types/WorkflowPhoneNumberNodeModelOutput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WorkflowPhoneNumberNodeModelOutput', () => {
  it('round-trips fully populated', () => {
    const value = {
      customSipHeaders: [{ key: 'test-value', value: 'test-value', type: 'static' }],
      transferDestination: { phoneNumber: 'test-value', type: 'phone' },
      transferType: 'blind',
      sipReferPlayDialtone: true,
      uui: {
        data: 'test-value',
        protocolDiscriminator: 'test-value',
        protocolDiscriminatorMode: 'prefix',
      },
      postDialDigits: { value: 'test-value', type: 'static' },
      label: 'test-value',
      position: { x: 1, y: 1 },
      edgeOrder: ['test-value'],
      providerConfigs: [
        {
          type: 'twilio',
          config: {
            transferDestination: { destination: 'test-value', type: 'phone' },
            postDialDigits: { value: 'test-value', type: 'static' },
            type: 'twilio_warm_conference_transfer',
          },
        },
      ],
    } as never;
    const wire = workflowPhoneNumberNodeModelOutputRequest.jsonOrThrow(value);
    const roundTripped = workflowPhoneNumberNodeModelOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
