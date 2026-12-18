import { describe, it, expect } from '@jest/globals';
import {
  sipColdConferenceTransferConfigInputTransferDestination,
  sipColdConferenceTransferConfigInputTransferDestinationRequest,
  sipColdConferenceTransferConfigInputTransferDestinationResponse,
} from '../../../../src/api/types/SipColdConferenceTransferConfigInputTransferDestination';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SipColdConferenceTransferConfigInputTransferDestination', () => {
  it('accepts branch: PhoneDestinationInput', () => {
    const value = { destination: 'test-value', type: 'phone' } as never;
    expect(() =>
      sipColdConferenceTransferConfigInputTransferDestinationResponse.parseOrThrow(
        sipColdConferenceTransferConfigInputTransferDestinationRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: PhoneDynamicVariableDestinationInput', () => {
    const value = { destination: 'test-value', type: 'phone_dynamic_variable' } as never;
    expect(() =>
      sipColdConferenceTransferConfigInputTransferDestinationResponse.parseOrThrow(
        sipColdConferenceTransferConfigInputTransferDestinationRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
