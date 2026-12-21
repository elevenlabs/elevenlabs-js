import { describe, it, expect } from '@jest/globals';
import {
  scimGroupResponseModel,
  scimGroupResponseModelRequest,
  scimGroupResponseModelResponse,
} from '../../../../src/api/types/ScimGroupResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ScimGroupResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      scimExternalId: 'test-value',
      displayName: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      seatType: 'workspace_admin',
    } as never;
    const wire = scimGroupResponseModelRequest.jsonOrThrow(value);
    const roundTripped = scimGroupResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit createdAtUnix', () => {
    const value = {
      scimExternalId: 'test-value',
      displayName: 'test-value',
      updatedAtUnix: 1,
      seatType: 'workspace_admin',
    } as never;
    const wire = scimGroupResponseModelRequest.jsonOrThrow(value);
    const roundTripped = scimGroupResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit updatedAtUnix', () => {
    const value = {
      scimExternalId: 'test-value',
      displayName: 'test-value',
      createdAtUnix: 1,
      seatType: 'workspace_admin',
    } as never;
    const wire = scimGroupResponseModelRequest.jsonOrThrow(value);
    const roundTripped = scimGroupResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit seatType', () => {
    const value = {
      scimExternalId: 'test-value',
      displayName: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
    } as never;
    const wire = scimGroupResponseModelRequest.jsonOrThrow(value);
    const roundTripped = scimGroupResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string displayName', () => {
    const value = {
      scimExternalId: 'test-value',
      displayName: 42,
      createdAtUnix: 1,
      updatedAtUnix: 1,
      seatType: 'workspace_admin',
    } as unknown;
    expect(() => scimGroupResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
