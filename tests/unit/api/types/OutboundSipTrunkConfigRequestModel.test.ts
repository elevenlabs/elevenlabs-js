import { describe, it, expect } from '@jest/globals';
import {
  outboundSipTrunkConfigRequestModel,
  outboundSipTrunkConfigRequestModelRequest,
  outboundSipTrunkConfigRequestModelResponse,
} from '../../../../src/api/types/OutboundSipTrunkConfigRequestModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('OutboundSipTrunkConfigRequestModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      address: 'test-value',
      transport: 'auto',
      mediaEncryption: 'disabled',
      headers: { key: 'test-value' },
      attributesToHeaders: { key: 'test-value' },
      credentials: { username: 'test-value', password: 'test-value' },
      enabledCodecs: ['G722/8000'],
    } as never;
    const wire = outboundSipTrunkConfigRequestModelRequest.jsonOrThrow(value);
    const roundTripped = outboundSipTrunkConfigRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit transport', () => {
    const value = {
      address: 'test-value',
      mediaEncryption: 'disabled',
      headers: { key: 'test-value' },
      attributesToHeaders: { key: 'test-value' },
      credentials: { username: 'test-value', password: 'test-value' },
      enabledCodecs: ['G722/8000'],
    } as never;
    const wire = outboundSipTrunkConfigRequestModelRequest.jsonOrThrow(value);
    const roundTripped = outboundSipTrunkConfigRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit mediaEncryption', () => {
    const value = {
      address: 'test-value',
      transport: 'auto',
      headers: { key: 'test-value' },
      attributesToHeaders: { key: 'test-value' },
      credentials: { username: 'test-value', password: 'test-value' },
      enabledCodecs: ['G722/8000'],
    } as never;
    const wire = outboundSipTrunkConfigRequestModelRequest.jsonOrThrow(value);
    const roundTripped = outboundSipTrunkConfigRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit headers', () => {
    const value = {
      address: 'test-value',
      transport: 'auto',
      mediaEncryption: 'disabled',
      attributesToHeaders: { key: 'test-value' },
      credentials: { username: 'test-value', password: 'test-value' },
      enabledCodecs: ['G722/8000'],
    } as never;
    const wire = outboundSipTrunkConfigRequestModelRequest.jsonOrThrow(value);
    const roundTripped = outboundSipTrunkConfigRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit attributesToHeaders', () => {
    const value = {
      address: 'test-value',
      transport: 'auto',
      mediaEncryption: 'disabled',
      headers: { key: 'test-value' },
      credentials: { username: 'test-value', password: 'test-value' },
      enabledCodecs: ['G722/8000'],
    } as never;
    const wire = outboundSipTrunkConfigRequestModelRequest.jsonOrThrow(value);
    const roundTripped = outboundSipTrunkConfigRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit credentials', () => {
    const value = {
      address: 'test-value',
      transport: 'auto',
      mediaEncryption: 'disabled',
      headers: { key: 'test-value' },
      attributesToHeaders: { key: 'test-value' },
      enabledCodecs: ['G722/8000'],
    } as never;
    const wire = outboundSipTrunkConfigRequestModelRequest.jsonOrThrow(value);
    const roundTripped = outboundSipTrunkConfigRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit enabledCodecs', () => {
    const value = {
      address: 'test-value',
      transport: 'auto',
      mediaEncryption: 'disabled',
      headers: { key: 'test-value' },
      attributesToHeaders: { key: 'test-value' },
      credentials: { username: 'test-value', password: 'test-value' },
    } as never;
    const wire = outboundSipTrunkConfigRequestModelRequest.jsonOrThrow(value);
    const roundTripped = outboundSipTrunkConfigRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string address', () => {
    const value = {
      address: 42,
      transport: 'auto',
      mediaEncryption: 'disabled',
      headers: { key: 'test-value' },
      attributesToHeaders: { key: 'test-value' },
      credentials: { username: 'test-value', password: 'test-value' },
      enabledCodecs: ['G722/8000'],
    } as unknown;
    expect(() => outboundSipTrunkConfigRequestModelRequest.jsonOrThrow(value)).toThrow();
  });
});
