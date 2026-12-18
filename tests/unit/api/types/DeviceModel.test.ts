import { describe, it, expect } from '@jest/globals';
import {
  deviceModel,
  deviceModelRequest,
  deviceModelResponse,
} from '../../../../src/api/types/DeviceModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('DeviceModel', () => {
  it('round-trips fully populated', () => {
    const value = { ip: 'test-value', hostname: 'test-value', typeId: 1 } as never;
    const wire = deviceModelRequest.jsonOrThrow(value);
    const roundTripped = deviceModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit ip', () => {
    const value = { hostname: 'test-value', typeId: 1 } as never;
    const wire = deviceModelRequest.jsonOrThrow(value);
    const roundTripped = deviceModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit hostname', () => {
    const value = { ip: 'test-value', typeId: 1 } as never;
    const wire = deviceModelRequest.jsonOrThrow(value);
    const roundTripped = deviceModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit typeId', () => {
    const value = { ip: 'test-value', hostname: 'test-value' } as never;
    const wire = deviceModelRequest.jsonOrThrow(value);
    const roundTripped = deviceModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
