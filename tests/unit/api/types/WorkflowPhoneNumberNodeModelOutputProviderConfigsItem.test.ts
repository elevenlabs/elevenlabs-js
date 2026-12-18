import { describe, it, expect } from '@jest/globals';
import {
  workflowPhoneNumberNodeModelOutputProviderConfigsItem,
  workflowPhoneNumberNodeModelOutputProviderConfigsItemRequest,
  workflowPhoneNumberNodeModelOutputProviderConfigsItemResponse,
} from '../../../../src/api/types/WorkflowPhoneNumberNodeModelOutputProviderConfigsItem';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WorkflowPhoneNumberNodeModelOutputProviderConfigsItem', () => {
  it('accepts branch: TwilioTransferOutput', () => {
    const value = {
      type: 'twilio',
      config: {
        transferDestination: { destination: 'test-value', type: 'phone' },
        postDialDigits: { value: 'test-value', type: 'static' },
        type: 'twilio_warm_conference_transfer',
      },
    } as never;
    expect(() =>
      workflowPhoneNumberNodeModelOutputProviderConfigsItemResponse.parseOrThrow(
        workflowPhoneNumberNodeModelOutputProviderConfigsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: SipTransferOutput', () => {
    const value = {
      type: 'sip_trunk',
      config: {
        customSipHeaders: [{ key: 'test-value', value: 'test-value', type: 'static' }],
        transferDestination: { destination: 'test-value', type: 'phone' },
        type: 'sip_cold_conference_transfer',
      },
    } as never;
    expect(() =>
      workflowPhoneNumberNodeModelOutputProviderConfigsItemResponse.parseOrThrow(
        workflowPhoneNumberNodeModelOutputProviderConfigsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: ExotelTransferOutput', () => {
    const value = {
      type: 'exotel',
      config: {
        transferDestination: { destination: 'test-value', type: 'phone' },
        type: 'exotel_cold_blind_transfer',
      },
    } as never;
    expect(() =>
      workflowPhoneNumberNodeModelOutputProviderConfigsItemResponse.parseOrThrow(
        workflowPhoneNumberNodeModelOutputProviderConfigsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
