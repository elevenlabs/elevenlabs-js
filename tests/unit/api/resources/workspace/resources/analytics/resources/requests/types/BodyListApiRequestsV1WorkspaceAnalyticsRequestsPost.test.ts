import { describe, it, expect } from '@jest/globals';
import {
  bodyListApiRequestsV1WorkspaceAnalyticsRequestsPost,
  bodyListApiRequestsV1WorkspaceAnalyticsRequestsPostRequest,
  bodyListApiRequestsV1WorkspaceAnalyticsRequestsPostResponse,
} from '../../../../../../../../../../src/api/resources/workspace/resources/analytics/resources/requests/types/BodyListApiRequestsV1WorkspaceAnalyticsRequestsPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyListApiRequestsV1WorkspaceAnalyticsRequestsPost', () => {
  it('round-trips fully populated', () => {
    const value = {
      startTime: 1577836800000,
      endTime: 1577836800000,
      limit: 1,
      sort: 'asc',
      filters: [{ column: 'test-value', operation: 'in', values: ['test-value'] }],
      search: 'test-value',
    } as never;
    const wire = bodyListApiRequestsV1WorkspaceAnalyticsRequestsPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyListApiRequestsV1WorkspaceAnalyticsRequestsPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit startTime', () => {
    const value = {
      endTime: 1577836800000,
      limit: 1,
      sort: 'asc',
      filters: [{ column: 'test-value', operation: 'in', values: ['test-value'] }],
      search: 'test-value',
    } as never;
    const wire = bodyListApiRequestsV1WorkspaceAnalyticsRequestsPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyListApiRequestsV1WorkspaceAnalyticsRequestsPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit endTime', () => {
    const value = {
      startTime: 1577836800000,
      limit: 1,
      sort: 'asc',
      filters: [{ column: 'test-value', operation: 'in', values: ['test-value'] }],
      search: 'test-value',
    } as never;
    const wire = bodyListApiRequestsV1WorkspaceAnalyticsRequestsPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyListApiRequestsV1WorkspaceAnalyticsRequestsPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit limit', () => {
    const value = {
      startTime: 1577836800000,
      endTime: 1577836800000,
      sort: 'asc',
      filters: [{ column: 'test-value', operation: 'in', values: ['test-value'] }],
      search: 'test-value',
    } as never;
    const wire = bodyListApiRequestsV1WorkspaceAnalyticsRequestsPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyListApiRequestsV1WorkspaceAnalyticsRequestsPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sort', () => {
    const value = {
      startTime: 1577836800000,
      endTime: 1577836800000,
      limit: 1,
      filters: [{ column: 'test-value', operation: 'in', values: ['test-value'] }],
      search: 'test-value',
    } as never;
    const wire = bodyListApiRequestsV1WorkspaceAnalyticsRequestsPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyListApiRequestsV1WorkspaceAnalyticsRequestsPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit filters', () => {
    const value = {
      startTime: 1577836800000,
      endTime: 1577836800000,
      limit: 1,
      sort: 'asc',
      search: 'test-value',
    } as never;
    const wire = bodyListApiRequestsV1WorkspaceAnalyticsRequestsPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyListApiRequestsV1WorkspaceAnalyticsRequestsPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit search', () => {
    const value = {
      startTime: 1577836800000,
      endTime: 1577836800000,
      limit: 1,
      sort: 'asc',
      filters: [{ column: 'test-value', operation: 'in', values: ['test-value'] }],
    } as never;
    const wire = bodyListApiRequestsV1WorkspaceAnalyticsRequestsPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyListApiRequestsV1WorkspaceAnalyticsRequestsPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
