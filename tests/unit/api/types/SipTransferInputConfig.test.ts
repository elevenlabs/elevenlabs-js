import { describe, it, expect } from '@jest/globals';
import {
  sipTransferInputConfig,
  sipTransferInputConfigRequest,
  sipTransferInputConfigResponse,
} from '../../../../src/api/types/SipTransferInputConfig';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SipTransferInputConfig', () => {
  it('accepts branch: SipColdConferenceTransferConfigInput', () => {
    const value = {
      customSipHeaders: [{ key: 'test-value', value: 'test-value', type: 'static' }],
      transferDestination: { destination: 'test-value', type: 'phone' },
      type: 'sip_cold_conference_transfer',
    } as never;
    expect(() =>
      sipTransferInputConfigResponse.parseOrThrow(sipTransferInputConfigRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: SipColdReferTransferConfigInput', () => {
    const value = {
      customSipHeaders: [{ key: 'test-value', value: 'test-value', type: 'static' }],
      transferDestination: { destination: 'test-value', type: 'phone' },
      uui: { data: 'test-value', protocolDiscriminator: 'test-value' },
      playDialtone: true,
      type: 'sip_cold_refer_transfer',
    } as never;
    expect(() =>
      sipTransferInputConfigResponse.parseOrThrow(sipTransferInputConfigRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
});
