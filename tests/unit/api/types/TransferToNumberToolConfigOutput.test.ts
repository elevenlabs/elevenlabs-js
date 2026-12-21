import { describe, it, expect } from '@jest/globals';
import {
  transferToNumberToolConfigOutput,
  transferToNumberToolConfigOutputRequest,
  transferToNumberToolConfigOutputResponse,
} from '../../../../src/api/types/TransferToNumberToolConfigOutput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TransferToNumberToolConfigOutput', () => {
  it('round-trips fully populated', () => {
    const value = {
      transfers: [
        {
          customSipHeaders: [{ key: 'test-value', value: 'test-value', type: 'static' }],
          transferDestination: { phoneNumber: 'test-value', type: 'phone' },
          transferType: 'blind',
          sipReferPlayDialtone: true,
          uui: { data: 'test-value', protocolDiscriminator: 'test-value' },
          postDialDigits: { value: 'test-value', type: 'static' },
          phoneNumber: 'test-value',
          condition: 'test-value',
        },
      ],
      transferRules: [
        {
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
          condition: 'test-value',
        },
      ],
      enableClientMessage: true,
    } as never;
    const wire = transferToNumberToolConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = transferToNumberToolConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit transferRules', () => {
    const value = {
      transfers: [
        {
          customSipHeaders: [{ key: 'test-value', value: 'test-value', type: 'static' }],
          transferDestination: { phoneNumber: 'test-value', type: 'phone' },
          transferType: 'blind',
          sipReferPlayDialtone: true,
          uui: { data: 'test-value', protocolDiscriminator: 'test-value' },
          postDialDigits: { value: 'test-value', type: 'static' },
          phoneNumber: 'test-value',
          condition: 'test-value',
        },
      ],
      enableClientMessage: true,
    } as never;
    const wire = transferToNumberToolConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = transferToNumberToolConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit enableClientMessage', () => {
    const value = {
      transfers: [
        {
          customSipHeaders: [{ key: 'test-value', value: 'test-value', type: 'static' }],
          transferDestination: { phoneNumber: 'test-value', type: 'phone' },
          transferType: 'blind',
          sipReferPlayDialtone: true,
          uui: { data: 'test-value', protocolDiscriminator: 'test-value' },
          postDialDigits: { value: 'test-value', type: 'static' },
          phoneNumber: 'test-value',
          condition: 'test-value',
        },
      ],
      transferRules: [
        {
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
          condition: 'test-value',
        },
      ],
    } as never;
    const wire = transferToNumberToolConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = transferToNumberToolConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
