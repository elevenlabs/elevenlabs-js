import { describe, it, expect } from '@jest/globals';
import {
  sipColdReferTransferConfigInput,
  sipColdReferTransferConfigInputRequest,
  sipColdReferTransferConfigInputResponse,
} from '../../../../src/api/types/SipColdReferTransferConfigInput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SipColdReferTransferConfigInput', () => {
  it('round-trips fully populated', () => {
    const value = {
      customSipHeaders: [{ key: 'test-value', value: 'test-value', type: 'static' }],
      transferDestination: { destination: 'test-value', type: 'phone' },
      uui: {
        data: 'test-value',
        protocolDiscriminator: 'test-value',
        protocolDiscriminatorMode: 'prefix',
      },
      playDialtone: true,
    } as never;
    const wire = sipColdReferTransferConfigInputRequest.jsonOrThrow(value);
    const roundTripped = sipColdReferTransferConfigInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit customSipHeaders', () => {
    const value = {
      transferDestination: { destination: 'test-value', type: 'phone' },
      uui: {
        data: 'test-value',
        protocolDiscriminator: 'test-value',
        protocolDiscriminatorMode: 'prefix',
      },
      playDialtone: true,
    } as never;
    const wire = sipColdReferTransferConfigInputRequest.jsonOrThrow(value);
    const roundTripped = sipColdReferTransferConfigInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit uui', () => {
    const value = {
      customSipHeaders: [{ key: 'test-value', value: 'test-value', type: 'static' }],
      transferDestination: { destination: 'test-value', type: 'phone' },
      playDialtone: true,
    } as never;
    const wire = sipColdReferTransferConfigInputRequest.jsonOrThrow(value);
    const roundTripped = sipColdReferTransferConfigInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit playDialtone', () => {
    const value = {
      customSipHeaders: [{ key: 'test-value', value: 'test-value', type: 'static' }],
      transferDestination: { destination: 'test-value', type: 'phone' },
      uui: {
        data: 'test-value',
        protocolDiscriminator: 'test-value',
        protocolDiscriminatorMode: 'prefix',
      },
    } as never;
    const wire = sipColdReferTransferConfigInputRequest.jsonOrThrow(value);
    const roundTripped = sipColdReferTransferConfigInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
