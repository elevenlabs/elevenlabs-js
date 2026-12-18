import { describe, it, expect } from '@jest/globals';
import {
  workflowPhoneNumberNodeModelOutputTransferDestination,
  workflowPhoneNumberNodeModelOutputTransferDestinationRequest,
  workflowPhoneNumberNodeModelOutputTransferDestinationResponse,
} from '../../../../src/api/types/WorkflowPhoneNumberNodeModelOutputTransferDestination';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WorkflowPhoneNumberNodeModelOutputTransferDestination', () => {
  it('accepts branch: PhoneNumberTransferDestination', () => {
    const value = { phoneNumber: 'test-value', type: 'phone' } as never;
    expect(() =>
      workflowPhoneNumberNodeModelOutputTransferDestinationResponse.parseOrThrow(
        workflowPhoneNumberNodeModelOutputTransferDestinationRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: SipUriTransferDestination', () => {
    const value = { sipUri: 'test-value', type: 'sip_uri' } as never;
    expect(() =>
      workflowPhoneNumberNodeModelOutputTransferDestinationResponse.parseOrThrow(
        workflowPhoneNumberNodeModelOutputTransferDestinationRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: PhoneNumberDynamicVariableTransferDestination', () => {
    const value = { phoneNumber: 'test-value', type: 'phone_dynamic_variable' } as never;
    expect(() =>
      workflowPhoneNumberNodeModelOutputTransferDestinationResponse.parseOrThrow(
        workflowPhoneNumberNodeModelOutputTransferDestinationRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: SipUriDynamicVariableTransferDestination', () => {
    const value = { sipUri: 'test-value', type: 'sip_uri_dynamic_variable' } as never;
    expect(() =>
      workflowPhoneNumberNodeModelOutputTransferDestinationResponse.parseOrThrow(
        workflowPhoneNumberNodeModelOutputTransferDestinationRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
