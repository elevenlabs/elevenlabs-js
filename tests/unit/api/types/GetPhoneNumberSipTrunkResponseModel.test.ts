import { describe, it, expect } from '@jest/globals';
import {
  getPhoneNumberSipTrunkResponseModel,
  getPhoneNumberSipTrunkResponseModelRequest,
  getPhoneNumberSipTrunkResponseModelResponse,
} from '../../../../src/api/types/GetPhoneNumberSipTrunkResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetPhoneNumberSipTrunkResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      phoneNumber: 'test-value',
      label: 'test-value',
      supportsInbound: true,
      supportsOutbound: true,
      phoneNumberId: 'test-value',
      assignedAgent: {
        agentId: 'test-value',
        agentName: 'test-value',
        environment: 'test-value',
        branchId: 'test-value',
      },
      providerConfig: {
        address: 'test-value',
        transport: 'auto',
        mediaEncryption: 'disabled',
        headers: { key: 'test-value' },
        attributesToHeaders: { key: 'test-value' },
        hasAuthCredentials: true,
        username: 'test-value',
        hasOutboundTrunk: true,
        enabledCodecs: ['G722/8000'],
      },
      outboundTrunk: {
        address: 'test-value',
        transport: 'auto',
        mediaEncryption: 'disabled',
        headers: { key: 'test-value' },
        attributesToHeaders: { key: 'test-value' },
        hasAuthCredentials: true,
        username: 'test-value',
        hasOutboundTrunk: true,
        enabledCodecs: ['G722/8000'],
      },
      inboundTrunk: {
        allowedAddresses: ['test-value'],
        allowedNumbers: ['test-value'],
        mediaEncryption: 'disabled',
        hasAuthCredentials: true,
        username: 'test-value',
        remoteDomains: ['test-value'],
        attributesToHeaders: { key: 'test-value' },
      },
      livekitStack: 'standard',
      storeSipMessages: true,
    } as never;
    const wire = getPhoneNumberSipTrunkResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getPhoneNumberSipTrunkResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit supportsInbound', () => {
    const value = {
      phoneNumber: 'test-value',
      label: 'test-value',
      supportsOutbound: true,
      phoneNumberId: 'test-value',
      assignedAgent: {
        agentId: 'test-value',
        agentName: 'test-value',
        environment: 'test-value',
        branchId: 'test-value',
      },
      providerConfig: {
        address: 'test-value',
        transport: 'auto',
        mediaEncryption: 'disabled',
        headers: { key: 'test-value' },
        attributesToHeaders: { key: 'test-value' },
        hasAuthCredentials: true,
        username: 'test-value',
        hasOutboundTrunk: true,
        enabledCodecs: ['G722/8000'],
      },
      outboundTrunk: {
        address: 'test-value',
        transport: 'auto',
        mediaEncryption: 'disabled',
        headers: { key: 'test-value' },
        attributesToHeaders: { key: 'test-value' },
        hasAuthCredentials: true,
        username: 'test-value',
        hasOutboundTrunk: true,
        enabledCodecs: ['G722/8000'],
      },
      inboundTrunk: {
        allowedAddresses: ['test-value'],
        allowedNumbers: ['test-value'],
        mediaEncryption: 'disabled',
        hasAuthCredentials: true,
        username: 'test-value',
        remoteDomains: ['test-value'],
        attributesToHeaders: { key: 'test-value' },
      },
      livekitStack: 'standard',
      storeSipMessages: true,
    } as never;
    const wire = getPhoneNumberSipTrunkResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getPhoneNumberSipTrunkResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit supportsOutbound', () => {
    const value = {
      phoneNumber: 'test-value',
      label: 'test-value',
      supportsInbound: true,
      phoneNumberId: 'test-value',
      assignedAgent: {
        agentId: 'test-value',
        agentName: 'test-value',
        environment: 'test-value',
        branchId: 'test-value',
      },
      providerConfig: {
        address: 'test-value',
        transport: 'auto',
        mediaEncryption: 'disabled',
        headers: { key: 'test-value' },
        attributesToHeaders: { key: 'test-value' },
        hasAuthCredentials: true,
        username: 'test-value',
        hasOutboundTrunk: true,
        enabledCodecs: ['G722/8000'],
      },
      outboundTrunk: {
        address: 'test-value',
        transport: 'auto',
        mediaEncryption: 'disabled',
        headers: { key: 'test-value' },
        attributesToHeaders: { key: 'test-value' },
        hasAuthCredentials: true,
        username: 'test-value',
        hasOutboundTrunk: true,
        enabledCodecs: ['G722/8000'],
      },
      inboundTrunk: {
        allowedAddresses: ['test-value'],
        allowedNumbers: ['test-value'],
        mediaEncryption: 'disabled',
        hasAuthCredentials: true,
        username: 'test-value',
        remoteDomains: ['test-value'],
        attributesToHeaders: { key: 'test-value' },
      },
      livekitStack: 'standard',
      storeSipMessages: true,
    } as never;
    const wire = getPhoneNumberSipTrunkResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getPhoneNumberSipTrunkResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit assignedAgent', () => {
    const value = {
      phoneNumber: 'test-value',
      label: 'test-value',
      supportsInbound: true,
      supportsOutbound: true,
      phoneNumberId: 'test-value',
      providerConfig: {
        address: 'test-value',
        transport: 'auto',
        mediaEncryption: 'disabled',
        headers: { key: 'test-value' },
        attributesToHeaders: { key: 'test-value' },
        hasAuthCredentials: true,
        username: 'test-value',
        hasOutboundTrunk: true,
        enabledCodecs: ['G722/8000'],
      },
      outboundTrunk: {
        address: 'test-value',
        transport: 'auto',
        mediaEncryption: 'disabled',
        headers: { key: 'test-value' },
        attributesToHeaders: { key: 'test-value' },
        hasAuthCredentials: true,
        username: 'test-value',
        hasOutboundTrunk: true,
        enabledCodecs: ['G722/8000'],
      },
      inboundTrunk: {
        allowedAddresses: ['test-value'],
        allowedNumbers: ['test-value'],
        mediaEncryption: 'disabled',
        hasAuthCredentials: true,
        username: 'test-value',
        remoteDomains: ['test-value'],
        attributesToHeaders: { key: 'test-value' },
      },
      livekitStack: 'standard',
      storeSipMessages: true,
    } as never;
    const wire = getPhoneNumberSipTrunkResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getPhoneNumberSipTrunkResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit providerConfig', () => {
    const value = {
      phoneNumber: 'test-value',
      label: 'test-value',
      supportsInbound: true,
      supportsOutbound: true,
      phoneNumberId: 'test-value',
      assignedAgent: {
        agentId: 'test-value',
        agentName: 'test-value',
        environment: 'test-value',
        branchId: 'test-value',
      },
      outboundTrunk: {
        address: 'test-value',
        transport: 'auto',
        mediaEncryption: 'disabled',
        headers: { key: 'test-value' },
        attributesToHeaders: { key: 'test-value' },
        hasAuthCredentials: true,
        username: 'test-value',
        hasOutboundTrunk: true,
        enabledCodecs: ['G722/8000'],
      },
      inboundTrunk: {
        allowedAddresses: ['test-value'],
        allowedNumbers: ['test-value'],
        mediaEncryption: 'disabled',
        hasAuthCredentials: true,
        username: 'test-value',
        remoteDomains: ['test-value'],
        attributesToHeaders: { key: 'test-value' },
      },
      livekitStack: 'standard',
      storeSipMessages: true,
    } as never;
    const wire = getPhoneNumberSipTrunkResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getPhoneNumberSipTrunkResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit outboundTrunk', () => {
    const value = {
      phoneNumber: 'test-value',
      label: 'test-value',
      supportsInbound: true,
      supportsOutbound: true,
      phoneNumberId: 'test-value',
      assignedAgent: {
        agentId: 'test-value',
        agentName: 'test-value',
        environment: 'test-value',
        branchId: 'test-value',
      },
      providerConfig: {
        address: 'test-value',
        transport: 'auto',
        mediaEncryption: 'disabled',
        headers: { key: 'test-value' },
        attributesToHeaders: { key: 'test-value' },
        hasAuthCredentials: true,
        username: 'test-value',
        hasOutboundTrunk: true,
        enabledCodecs: ['G722/8000'],
      },
      inboundTrunk: {
        allowedAddresses: ['test-value'],
        allowedNumbers: ['test-value'],
        mediaEncryption: 'disabled',
        hasAuthCredentials: true,
        username: 'test-value',
        remoteDomains: ['test-value'],
        attributesToHeaders: { key: 'test-value' },
      },
      livekitStack: 'standard',
      storeSipMessages: true,
    } as never;
    const wire = getPhoneNumberSipTrunkResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getPhoneNumberSipTrunkResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit inboundTrunk', () => {
    const value = {
      phoneNumber: 'test-value',
      label: 'test-value',
      supportsInbound: true,
      supportsOutbound: true,
      phoneNumberId: 'test-value',
      assignedAgent: {
        agentId: 'test-value',
        agentName: 'test-value',
        environment: 'test-value',
        branchId: 'test-value',
      },
      providerConfig: {
        address: 'test-value',
        transport: 'auto',
        mediaEncryption: 'disabled',
        headers: { key: 'test-value' },
        attributesToHeaders: { key: 'test-value' },
        hasAuthCredentials: true,
        username: 'test-value',
        hasOutboundTrunk: true,
        enabledCodecs: ['G722/8000'],
      },
      outboundTrunk: {
        address: 'test-value',
        transport: 'auto',
        mediaEncryption: 'disabled',
        headers: { key: 'test-value' },
        attributesToHeaders: { key: 'test-value' },
        hasAuthCredentials: true,
        username: 'test-value',
        hasOutboundTrunk: true,
        enabledCodecs: ['G722/8000'],
      },
      livekitStack: 'standard',
      storeSipMessages: true,
    } as never;
    const wire = getPhoneNumberSipTrunkResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getPhoneNumberSipTrunkResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit storeSipMessages', () => {
    const value = {
      phoneNumber: 'test-value',
      label: 'test-value',
      supportsInbound: true,
      supportsOutbound: true,
      phoneNumberId: 'test-value',
      assignedAgent: {
        agentId: 'test-value',
        agentName: 'test-value',
        environment: 'test-value',
        branchId: 'test-value',
      },
      providerConfig: {
        address: 'test-value',
        transport: 'auto',
        mediaEncryption: 'disabled',
        headers: { key: 'test-value' },
        attributesToHeaders: { key: 'test-value' },
        hasAuthCredentials: true,
        username: 'test-value',
        hasOutboundTrunk: true,
        enabledCodecs: ['G722/8000'],
      },
      outboundTrunk: {
        address: 'test-value',
        transport: 'auto',
        mediaEncryption: 'disabled',
        headers: { key: 'test-value' },
        attributesToHeaders: { key: 'test-value' },
        hasAuthCredentials: true,
        username: 'test-value',
        hasOutboundTrunk: true,
        enabledCodecs: ['G722/8000'],
      },
      inboundTrunk: {
        allowedAddresses: ['test-value'],
        allowedNumbers: ['test-value'],
        mediaEncryption: 'disabled',
        hasAuthCredentials: true,
        username: 'test-value',
        remoteDomains: ['test-value'],
        attributesToHeaders: { key: 'test-value' },
      },
      livekitStack: 'standard',
    } as never;
    const wire = getPhoneNumberSipTrunkResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getPhoneNumberSipTrunkResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string phoneNumber', () => {
    const value = {
      phoneNumber: 42,
      label: 'test-value',
      supportsInbound: true,
      supportsOutbound: true,
      phoneNumberId: 'test-value',
      assignedAgent: {
        agentId: 'test-value',
        agentName: 'test-value',
        environment: 'test-value',
        branchId: 'test-value',
      },
      providerConfig: {
        address: 'test-value',
        transport: 'auto',
        mediaEncryption: 'disabled',
        headers: { key: 'test-value' },
        attributesToHeaders: { key: 'test-value' },
        hasAuthCredentials: true,
        username: 'test-value',
        hasOutboundTrunk: true,
        enabledCodecs: ['G722/8000'],
      },
      outboundTrunk: {
        address: 'test-value',
        transport: 'auto',
        mediaEncryption: 'disabled',
        headers: { key: 'test-value' },
        attributesToHeaders: { key: 'test-value' },
        hasAuthCredentials: true,
        username: 'test-value',
        hasOutboundTrunk: true,
        enabledCodecs: ['G722/8000'],
      },
      inboundTrunk: {
        allowedAddresses: ['test-value'],
        allowedNumbers: ['test-value'],
        mediaEncryption: 'disabled',
        hasAuthCredentials: true,
        username: 'test-value',
        remoteDomains: ['test-value'],
        attributesToHeaders: { key: 'test-value' },
      },
      livekitStack: 'standard',
      storeSipMessages: true,
    } as unknown;
    expect(() => getPhoneNumberSipTrunkResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
