import { describe, it, expect } from '@jest/globals';
import {
  workflowPhoneNumberNodeModelInputProviderConfigsItem,
  workflowPhoneNumberNodeModelInputProviderConfigsItemRequest,
  workflowPhoneNumberNodeModelInputProviderConfigsItemResponse,
} from '../../../../src/api/types/WorkflowPhoneNumberNodeModelInputProviderConfigsItem';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WorkflowPhoneNumberNodeModelInputProviderConfigsItem', () => {
  it('accepts branch: TwilioTransferInput', () => {
    const value = {
      config: {
        transferDestination: { destination: 'test-value', type: 'phone' },
        type: 'twilio_warm_conference_transfer',
      },
      type: 'twilio',
    } as never;
    expect(() =>
      workflowPhoneNumberNodeModelInputProviderConfigsItemResponse.parseOrThrow(
        workflowPhoneNumberNodeModelInputProviderConfigsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: SipTransferInput', () => {
    const value = {
      config: {
        transferDestination: { destination: 'test-value', type: 'phone' },
        type: 'sip_cold_conference_transfer',
      },
      type: 'sip_trunk',
    } as never;
    expect(() =>
      workflowPhoneNumberNodeModelInputProviderConfigsItemResponse.parseOrThrow(
        workflowPhoneNumberNodeModelInputProviderConfigsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: ExotelTransferInput', () => {
    const value = {
      config: {
        transferDestination: { destination: 'test-value', type: 'phone' },
        type: 'exotel_cold_blind_transfer',
      },
      type: 'exotel',
    } as never;
    expect(() =>
      workflowPhoneNumberNodeModelInputProviderConfigsItemResponse.parseOrThrow(
        workflowPhoneNumberNodeModelInputProviderConfigsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
