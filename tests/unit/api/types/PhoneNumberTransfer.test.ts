import { describe, it, expect } from '@jest/globals';
import {
  phoneNumberTransfer,
  phoneNumberTransferRequest,
  phoneNumberTransferResponse,
} from '../../../../src/api/types/PhoneNumberTransfer';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('PhoneNumberTransfer', () => {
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
      phoneNumber: 'test-value',
      condition: 'test-value',
    } as never;
    const wire = phoneNumberTransferRequest.jsonOrThrow(value);
    const roundTripped = phoneNumberTransferResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit customSipHeaders', () => {
    const value = {
      transferDestination: { phoneNumber: 'test-value', type: 'phone' },
      transferType: 'blind',
      sipReferPlayDialtone: true,
      uui: {
        data: 'test-value',
        protocolDiscriminator: 'test-value',
        protocolDiscriminatorMode: 'prefix',
      },
      postDialDigits: { value: 'test-value', type: 'static' },
      phoneNumber: 'test-value',
      condition: 'test-value',
    } as never;
    const wire = phoneNumberTransferRequest.jsonOrThrow(value);
    const roundTripped = phoneNumberTransferResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit transferType', () => {
    const value = {
      customSipHeaders: [{ key: 'test-value', value: 'test-value', type: 'static' }],
      transferDestination: { phoneNumber: 'test-value', type: 'phone' },
      sipReferPlayDialtone: true,
      uui: {
        data: 'test-value',
        protocolDiscriminator: 'test-value',
        protocolDiscriminatorMode: 'prefix',
      },
      postDialDigits: { value: 'test-value', type: 'static' },
      phoneNumber: 'test-value',
      condition: 'test-value',
    } as never;
    const wire = phoneNumberTransferRequest.jsonOrThrow(value);
    const roundTripped = phoneNumberTransferResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sipReferPlayDialtone', () => {
    const value = {
      customSipHeaders: [{ key: 'test-value', value: 'test-value', type: 'static' }],
      transferDestination: { phoneNumber: 'test-value', type: 'phone' },
      transferType: 'blind',
      uui: {
        data: 'test-value',
        protocolDiscriminator: 'test-value',
        protocolDiscriminatorMode: 'prefix',
      },
      postDialDigits: { value: 'test-value', type: 'static' },
      phoneNumber: 'test-value',
      condition: 'test-value',
    } as never;
    const wire = phoneNumberTransferRequest.jsonOrThrow(value);
    const roundTripped = phoneNumberTransferResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit uui', () => {
    const value = {
      customSipHeaders: [{ key: 'test-value', value: 'test-value', type: 'static' }],
      transferDestination: { phoneNumber: 'test-value', type: 'phone' },
      transferType: 'blind',
      sipReferPlayDialtone: true,
      postDialDigits: { value: 'test-value', type: 'static' },
      phoneNumber: 'test-value',
      condition: 'test-value',
    } as never;
    const wire = phoneNumberTransferRequest.jsonOrThrow(value);
    const roundTripped = phoneNumberTransferResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit postDialDigits', () => {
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
      phoneNumber: 'test-value',
      condition: 'test-value',
    } as never;
    const wire = phoneNumberTransferRequest.jsonOrThrow(value);
    const roundTripped = phoneNumberTransferResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit phoneNumber', () => {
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
      condition: 'test-value',
    } as never;
    const wire = phoneNumberTransferRequest.jsonOrThrow(value);
    const roundTripped = phoneNumberTransferResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string condition', () => {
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
      phoneNumber: 'test-value',
      condition: 42,
    } as unknown;
    expect(() => phoneNumberTransferRequest.jsonOrThrow(value)).toThrow();
  });
});
