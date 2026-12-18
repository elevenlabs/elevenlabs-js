import { describe, it, expect } from '@jest/globals';
import {
  updatePhoneNumberRequest,
  updatePhoneNumberRequestRequest,
  updatePhoneNumberRequestResponse,
} from '../../../../../../../../src/api/resources/agents/resources/phoneNumbers/types/UpdatePhoneNumberRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('UpdatePhoneNumberRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      agentId: 'test-value',
      label: 'test-value',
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
      livekitStack: 'standard',
      storeSipMessages: true,
      environment: 'test-value',
      branchId: 'test-value',
    } as never;
    const wire = updatePhoneNumberRequestRequest.jsonOrThrow(value);
    const roundTripped = updatePhoneNumberRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit agentId', () => {
    const value = {
      label: 'test-value',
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
      livekitStack: 'standard',
      storeSipMessages: true,
      environment: 'test-value',
      branchId: 'test-value',
    } as never;
    const wire = updatePhoneNumberRequestRequest.jsonOrThrow(value);
    const roundTripped = updatePhoneNumberRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit label', () => {
    const value = {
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
      livekitStack: 'standard',
      storeSipMessages: true,
      environment: 'test-value',
      branchId: 'test-value',
    } as never;
    const wire = updatePhoneNumberRequestRequest.jsonOrThrow(value);
    const roundTripped = updatePhoneNumberRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit inboundTrunkConfig', () => {
    const value = {
      agentId: 'test-value',
      label: 'test-value',
      outboundTrunkConfig: {
        address: 'test-value',
        transport: 'auto',
        mediaEncryption: 'disabled',
        headers: { key: 'test-value' },
        attributesToHeaders: { key: 'test-value' },
        credentials: { username: 'test-value', password: 'test-value' },
        enabledCodecs: ['G722/8000'],
      },
      livekitStack: 'standard',
      storeSipMessages: true,
      environment: 'test-value',
      branchId: 'test-value',
    } as never;
    const wire = updatePhoneNumberRequestRequest.jsonOrThrow(value);
    const roundTripped = updatePhoneNumberRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit outboundTrunkConfig', () => {
    const value = {
      agentId: 'test-value',
      label: 'test-value',
      inboundTrunkConfig: {
        allowedAddresses: ['test-value'],
        allowedNumbers: ['test-value'],
        mediaEncryption: 'disabled',
        credentials: { username: 'test-value', password: 'test-value' },
        remoteDomains: ['test-value'],
        attributesToHeaders: { key: 'test-value' },
      },
      livekitStack: 'standard',
      storeSipMessages: true,
      environment: 'test-value',
      branchId: 'test-value',
    } as never;
    const wire = updatePhoneNumberRequestRequest.jsonOrThrow(value);
    const roundTripped = updatePhoneNumberRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit livekitStack', () => {
    const value = {
      agentId: 'test-value',
      label: 'test-value',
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
      storeSipMessages: true,
      environment: 'test-value',
      branchId: 'test-value',
    } as never;
    const wire = updatePhoneNumberRequestRequest.jsonOrThrow(value);
    const roundTripped = updatePhoneNumberRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit storeSipMessages', () => {
    const value = {
      agentId: 'test-value',
      label: 'test-value',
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
      livekitStack: 'standard',
      environment: 'test-value',
      branchId: 'test-value',
    } as never;
    const wire = updatePhoneNumberRequestRequest.jsonOrThrow(value);
    const roundTripped = updatePhoneNumberRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit environment', () => {
    const value = {
      agentId: 'test-value',
      label: 'test-value',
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
      livekitStack: 'standard',
      storeSipMessages: true,
      branchId: 'test-value',
    } as never;
    const wire = updatePhoneNumberRequestRequest.jsonOrThrow(value);
    const roundTripped = updatePhoneNumberRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit branchId', () => {
    const value = {
      agentId: 'test-value',
      label: 'test-value',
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
      livekitStack: 'standard',
      storeSipMessages: true,
      environment: 'test-value',
    } as never;
    const wire = updatePhoneNumberRequestRequest.jsonOrThrow(value);
    const roundTripped = updatePhoneNumberRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
