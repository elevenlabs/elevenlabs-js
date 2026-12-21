import { describe, it, expect } from '@jest/globals';
import {
  createSipTrunkPhoneNumberRequest,
  createSipTrunkPhoneNumberRequestRequest,
  createSipTrunkPhoneNumberRequestResponse,
} from '../../../../src/api/types/CreateSipTrunkPhoneNumberRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CreateSipTrunkPhoneNumberRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      phoneNumber: 'test-value',
      label: 'test-value',
      supportsInbound: true,
      supportsOutbound: true,
      agentId: 'test-value',
      inboundTrunkConfig: {
        allowedAddresses: ['test-value'],
        allowedNumbers: ['test-value'],
        mediaEncryption: 'disabled',
        credentials: { username: 'test-value', password: 'test-value' },
        remoteDomains: ['test-value'],
        attributesToHeaders: { key: 'test-value' },
      },
      outboundTrunkConfig: {
        address: 'test-value',
        transport: 'auto',
        mediaEncryption: 'disabled',
        headers: { key: 'test-value' },
        attributesToHeaders: { key: 'test-value' },
        credentials: { username: 'test-value', password: 'test-value' },
        enabledCodecs: ['G722/8000'],
      },
    } as never;
    const wire = createSipTrunkPhoneNumberRequestRequest.jsonOrThrow(value);
    const roundTripped = createSipTrunkPhoneNumberRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit supportsInbound', () => {
    const value = {
      phoneNumber: 'test-value',
      label: 'test-value',
      supportsOutbound: true,
      agentId: 'test-value',
      inboundTrunkConfig: {
        allowedAddresses: ['test-value'],
        allowedNumbers: ['test-value'],
        mediaEncryption: 'disabled',
        credentials: { username: 'test-value', password: 'test-value' },
        remoteDomains: ['test-value'],
        attributesToHeaders: { key: 'test-value' },
      },
      outboundTrunkConfig: {
        address: 'test-value',
        transport: 'auto',
        mediaEncryption: 'disabled',
        headers: { key: 'test-value' },
        attributesToHeaders: { key: 'test-value' },
        credentials: { username: 'test-value', password: 'test-value' },
        enabledCodecs: ['G722/8000'],
      },
    } as never;
    const wire = createSipTrunkPhoneNumberRequestRequest.jsonOrThrow(value);
    const roundTripped = createSipTrunkPhoneNumberRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit supportsOutbound', () => {
    const value = {
      phoneNumber: 'test-value',
      label: 'test-value',
      supportsInbound: true,
      agentId: 'test-value',
      inboundTrunkConfig: {
        allowedAddresses: ['test-value'],
        allowedNumbers: ['test-value'],
        mediaEncryption: 'disabled',
        credentials: { username: 'test-value', password: 'test-value' },
        remoteDomains: ['test-value'],
        attributesToHeaders: { key: 'test-value' },
      },
      outboundTrunkConfig: {
        address: 'test-value',
        transport: 'auto',
        mediaEncryption: 'disabled',
        headers: { key: 'test-value' },
        attributesToHeaders: { key: 'test-value' },
        credentials: { username: 'test-value', password: 'test-value' },
        enabledCodecs: ['G722/8000'],
      },
    } as never;
    const wire = createSipTrunkPhoneNumberRequestRequest.jsonOrThrow(value);
    const roundTripped = createSipTrunkPhoneNumberRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit agentId', () => {
    const value = {
      phoneNumber: 'test-value',
      label: 'test-value',
      supportsInbound: true,
      supportsOutbound: true,
      inboundTrunkConfig: {
        allowedAddresses: ['test-value'],
        allowedNumbers: ['test-value'],
        mediaEncryption: 'disabled',
        credentials: { username: 'test-value', password: 'test-value' },
        remoteDomains: ['test-value'],
        attributesToHeaders: { key: 'test-value' },
      },
      outboundTrunkConfig: {
        address: 'test-value',
        transport: 'auto',
        mediaEncryption: 'disabled',
        headers: { key: 'test-value' },
        attributesToHeaders: { key: 'test-value' },
        credentials: { username: 'test-value', password: 'test-value' },
        enabledCodecs: ['G722/8000'],
      },
    } as never;
    const wire = createSipTrunkPhoneNumberRequestRequest.jsonOrThrow(value);
    const roundTripped = createSipTrunkPhoneNumberRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit inboundTrunkConfig', () => {
    const value = {
      phoneNumber: 'test-value',
      label: 'test-value',
      supportsInbound: true,
      supportsOutbound: true,
      agentId: 'test-value',
      outboundTrunkConfig: {
        address: 'test-value',
        transport: 'auto',
        mediaEncryption: 'disabled',
        headers: { key: 'test-value' },
        attributesToHeaders: { key: 'test-value' },
        credentials: { username: 'test-value', password: 'test-value' },
        enabledCodecs: ['G722/8000'],
      },
    } as never;
    const wire = createSipTrunkPhoneNumberRequestRequest.jsonOrThrow(value);
    const roundTripped = createSipTrunkPhoneNumberRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit outboundTrunkConfig', () => {
    const value = {
      phoneNumber: 'test-value',
      label: 'test-value',
      supportsInbound: true,
      supportsOutbound: true,
      agentId: 'test-value',
      inboundTrunkConfig: {
        allowedAddresses: ['test-value'],
        allowedNumbers: ['test-value'],
        mediaEncryption: 'disabled',
        credentials: { username: 'test-value', password: 'test-value' },
        remoteDomains: ['test-value'],
        attributesToHeaders: { key: 'test-value' },
      },
    } as never;
    const wire = createSipTrunkPhoneNumberRequestRequest.jsonOrThrow(value);
    const roundTripped = createSipTrunkPhoneNumberRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string phoneNumber', () => {
    const value = {
      phoneNumber: 42,
      label: 'test-value',
      supportsInbound: true,
      supportsOutbound: true,
      agentId: 'test-value',
      inboundTrunkConfig: {
        allowedAddresses: ['test-value'],
        allowedNumbers: ['test-value'],
        mediaEncryption: 'disabled',
        credentials: { username: 'test-value', password: 'test-value' },
        remoteDomains: ['test-value'],
        attributesToHeaders: { key: 'test-value' },
      },
      outboundTrunkConfig: {
        address: 'test-value',
        transport: 'auto',
        mediaEncryption: 'disabled',
        headers: { key: 'test-value' },
        attributesToHeaders: { key: 'test-value' },
        credentials: { username: 'test-value', password: 'test-value' },
        enabledCodecs: ['G722/8000'],
      },
    } as unknown;
    expect(() => createSipTrunkPhoneNumberRequestRequest.jsonOrThrow(value)).toThrow();
  });
});
