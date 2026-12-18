import { describe, it, expect } from '@jest/globals';
import {
  bodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePost,
  bodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePostRequest,
  bodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePostResponse,
} from '../../../../../../../../src/api/resources/workspace/resources/usage/types/BodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePost', () => {
  it('round-trips fully populated', () => {
    const value = {
      startTime: 1577836800000,
      endTime: 1577836800000,
      intervalSeconds: 86400,
      groupBy: ['model'],
      filters: [{ column: 'model', operation: 'eq', values: ['test-value'] }],
    } as never;
    const wire = bodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit groupBy', () => {
    const value = {
      startTime: 1577836800000,
      endTime: 1577836800000,
      intervalSeconds: 86400,
      filters: [{ column: 'model', operation: 'eq', values: ['test-value'] }],
    } as never;
    const wire = bodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit filters', () => {
    const value = {
      startTime: 1577836800000,
      endTime: 1577836800000,
      intervalSeconds: 86400,
      groupBy: ['model'],
    } as never;
    const wire = bodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric startTime', () => {
    const value = {
      startTime: 'not-a-number',
      endTime: 1577836800000,
      intervalSeconds: 86400,
      groupBy: ['model'],
      filters: [{ column: 'model', operation: 'eq', values: ['test-value'] }],
    } as unknown;
    expect(() =>
      bodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePostRequest.jsonOrThrow(value),
    ).toThrow();
  });
});
