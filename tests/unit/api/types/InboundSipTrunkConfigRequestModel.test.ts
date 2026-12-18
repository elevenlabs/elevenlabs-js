import { describe, it, expect } from '@jest/globals';
import {
  inboundSipTrunkConfigRequestModel,
  inboundSipTrunkConfigRequestModelRequest,
  inboundSipTrunkConfigRequestModelResponse,
} from '../../../../src/api/types/InboundSipTrunkConfigRequestModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('InboundSipTrunkConfigRequestModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      allowedAddresses: ['test-value'],
      allowedNumbers: ['test-value'],
      mediaEncryption: 'disabled',
      credentials: { username: 'test-value', password: 'test-value' },
      remoteDomains: ['test-value'],
      attributesToHeaders: { key: 'test-value' },
    } as never;
    const wire = inboundSipTrunkConfigRequestModelRequest.jsonOrThrow(value);
    const roundTripped = inboundSipTrunkConfigRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit allowedAddresses', () => {
    const value = {
      allowedNumbers: ['test-value'],
      mediaEncryption: 'disabled',
      credentials: { username: 'test-value', password: 'test-value' },
      remoteDomains: ['test-value'],
      attributesToHeaders: { key: 'test-value' },
    } as never;
    const wire = inboundSipTrunkConfigRequestModelRequest.jsonOrThrow(value);
    const roundTripped = inboundSipTrunkConfigRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit allowedNumbers', () => {
    const value = {
      allowedAddresses: ['test-value'],
      mediaEncryption: 'disabled',
      credentials: { username: 'test-value', password: 'test-value' },
      remoteDomains: ['test-value'],
      attributesToHeaders: { key: 'test-value' },
    } as never;
    const wire = inboundSipTrunkConfigRequestModelRequest.jsonOrThrow(value);
    const roundTripped = inboundSipTrunkConfigRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit mediaEncryption', () => {
    const value = {
      allowedAddresses: ['test-value'],
      allowedNumbers: ['test-value'],
      credentials: { username: 'test-value', password: 'test-value' },
      remoteDomains: ['test-value'],
      attributesToHeaders: { key: 'test-value' },
    } as never;
    const wire = inboundSipTrunkConfigRequestModelRequest.jsonOrThrow(value);
    const roundTripped = inboundSipTrunkConfigRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit credentials', () => {
    const value = {
      allowedAddresses: ['test-value'],
      allowedNumbers: ['test-value'],
      mediaEncryption: 'disabled',
      remoteDomains: ['test-value'],
      attributesToHeaders: { key: 'test-value' },
    } as never;
    const wire = inboundSipTrunkConfigRequestModelRequest.jsonOrThrow(value);
    const roundTripped = inboundSipTrunkConfigRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit remoteDomains', () => {
    const value = {
      allowedAddresses: ['test-value'],
      allowedNumbers: ['test-value'],
      mediaEncryption: 'disabled',
      credentials: { username: 'test-value', password: 'test-value' },
      attributesToHeaders: { key: 'test-value' },
    } as never;
    const wire = inboundSipTrunkConfigRequestModelRequest.jsonOrThrow(value);
    const roundTripped = inboundSipTrunkConfigRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit attributesToHeaders', () => {
    const value = {
      allowedAddresses: ['test-value'],
      allowedNumbers: ['test-value'],
      mediaEncryption: 'disabled',
      credentials: { username: 'test-value', password: 'test-value' },
      remoteDomains: ['test-value'],
    } as never;
    const wire = inboundSipTrunkConfigRequestModelRequest.jsonOrThrow(value);
    const roundTripped = inboundSipTrunkConfigRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
