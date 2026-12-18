import { describe, it, expect } from '@jest/globals';
import {
  actorModel,
  actorModelRequest,
  actorModelResponse,
} from '../../../../src/api/types/ActorModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ActorModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      user: {
        name: 'test-value',
        uid: 'test-value',
        typeId: 0,
        type: 'test-value',
        emailAddr: 'test-value',
        fullName: 'test-value',
        domain: 'test-value',
      },
      appName: 'test-value',
      appUid: 'test-value',
      session: { key: {} },
    } as never;
    const wire = actorModelRequest.jsonOrThrow(value);
    const roundTripped = actorModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit appName', () => {
    const value = {
      user: {
        name: 'test-value',
        uid: 'test-value',
        typeId: 0,
        type: 'test-value',
        emailAddr: 'test-value',
        fullName: 'test-value',
        domain: 'test-value',
      },
      appUid: 'test-value',
      session: { key: {} },
    } as never;
    const wire = actorModelRequest.jsonOrThrow(value);
    const roundTripped = actorModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit appUid', () => {
    const value = {
      user: {
        name: 'test-value',
        uid: 'test-value',
        typeId: 0,
        type: 'test-value',
        emailAddr: 'test-value',
        fullName: 'test-value',
        domain: 'test-value',
      },
      appName: 'test-value',
      session: { key: {} },
    } as never;
    const wire = actorModelRequest.jsonOrThrow(value);
    const roundTripped = actorModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit session', () => {
    const value = {
      user: {
        name: 'test-value',
        uid: 'test-value',
        typeId: 0,
        type: 'test-value',
        emailAddr: 'test-value',
        fullName: 'test-value',
        domain: 'test-value',
      },
      appName: 'test-value',
      appUid: 'test-value',
    } as never;
    const wire = actorModelRequest.jsonOrThrow(value);
    const roundTripped = actorModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
