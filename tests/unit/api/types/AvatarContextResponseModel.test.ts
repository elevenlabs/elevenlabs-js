import { describe, it, expect } from '@jest/globals';
import {
  avatarContextResponseModel,
  avatarContextResponseModelRequest,
  avatarContextResponseModelResponse,
} from '../../../../src/api/types/AvatarContextResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AvatarContextResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      avatarId: 'test-value',
      avatarStyleId: 'test-value',
      avatarName: 'test-value',
      avatarStyleName: 'test-value',
    } as never;
    const wire = avatarContextResponseModelRequest.jsonOrThrow(value);
    const roundTripped = avatarContextResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit avatarId', () => {
    const value = {
      avatarStyleId: 'test-value',
      avatarName: 'test-value',
      avatarStyleName: 'test-value',
    } as never;
    const wire = avatarContextResponseModelRequest.jsonOrThrow(value);
    const roundTripped = avatarContextResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit avatarStyleId', () => {
    const value = {
      avatarId: 'test-value',
      avatarName: 'test-value',
      avatarStyleName: 'test-value',
    } as never;
    const wire = avatarContextResponseModelRequest.jsonOrThrow(value);
    const roundTripped = avatarContextResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit avatarName', () => {
    const value = {
      avatarId: 'test-value',
      avatarStyleId: 'test-value',
      avatarStyleName: 'test-value',
    } as never;
    const wire = avatarContextResponseModelRequest.jsonOrThrow(value);
    const roundTripped = avatarContextResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit avatarStyleName', () => {
    const value = {
      avatarId: 'test-value',
      avatarStyleId: 'test-value',
      avatarName: 'test-value',
    } as never;
    const wire = avatarContextResponseModelRequest.jsonOrThrow(value);
    const roundTripped = avatarContextResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
