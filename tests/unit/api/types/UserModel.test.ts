import { describe, it, expect } from '@jest/globals';
import {
  userModel,
  userModelRequest,
  userModelResponse,
} from '../../../../src/api/types/UserModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('UserModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      name: 'test-value',
      uid: 'test-value',
      typeId: 0,
      type: 'test-value',
      emailAddr: 'test-value',
      fullName: 'test-value',
      domain: 'test-value',
    } as never;
    const wire = userModelRequest.jsonOrThrow(value);
    const roundTripped = userModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit name', () => {
    const value = {
      uid: 'test-value',
      typeId: 0,
      type: 'test-value',
      emailAddr: 'test-value',
      fullName: 'test-value',
      domain: 'test-value',
    } as never;
    const wire = userModelRequest.jsonOrThrow(value);
    const roundTripped = userModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit uid', () => {
    const value = {
      name: 'test-value',
      typeId: 0,
      type: 'test-value',
      emailAddr: 'test-value',
      fullName: 'test-value',
      domain: 'test-value',
    } as never;
    const wire = userModelRequest.jsonOrThrow(value);
    const roundTripped = userModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit typeId', () => {
    const value = {
      name: 'test-value',
      uid: 'test-value',
      type: 'test-value',
      emailAddr: 'test-value',
      fullName: 'test-value',
      domain: 'test-value',
    } as never;
    const wire = userModelRequest.jsonOrThrow(value);
    const roundTripped = userModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit type', () => {
    const value = {
      name: 'test-value',
      uid: 'test-value',
      typeId: 0,
      emailAddr: 'test-value',
      fullName: 'test-value',
      domain: 'test-value',
    } as never;
    const wire = userModelRequest.jsonOrThrow(value);
    const roundTripped = userModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit emailAddr', () => {
    const value = {
      name: 'test-value',
      uid: 'test-value',
      typeId: 0,
      type: 'test-value',
      fullName: 'test-value',
      domain: 'test-value',
    } as never;
    const wire = userModelRequest.jsonOrThrow(value);
    const roundTripped = userModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit fullName', () => {
    const value = {
      name: 'test-value',
      uid: 'test-value',
      typeId: 0,
      type: 'test-value',
      emailAddr: 'test-value',
      domain: 'test-value',
    } as never;
    const wire = userModelRequest.jsonOrThrow(value);
    const roundTripped = userModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit domain', () => {
    const value = {
      name: 'test-value',
      uid: 'test-value',
      typeId: 0,
      type: 'test-value',
      emailAddr: 'test-value',
      fullName: 'test-value',
    } as never;
    const wire = userModelRequest.jsonOrThrow(value);
    const roundTripped = userModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
