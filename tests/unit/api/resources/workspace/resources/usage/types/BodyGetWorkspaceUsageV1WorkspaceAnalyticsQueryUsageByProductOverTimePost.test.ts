import { describe, it, expect } from '@jest/globals';
import {
  bodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePost,
  bodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePostRequest,
  bodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePostResponse,
} from '../../../../../../../../src/api/resources/workspace/resources/usage/types/BodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePost', () => {
  it('round-trips fully populated', () => {
    const value = {
      startTime: 1577836800000,
      endTime: 1577836800000,
      intervalSeconds: 1,
      groupBy: ['product_type'],
      filters: [{ column: 'test-value', operation: 'in', values: ['test-value'] }],
      timeZone: 'test-value',
    } as never;
    const wire =
      bodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      bodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit intervalSeconds', () => {
    const value = {
      startTime: 1577836800000,
      endTime: 1577836800000,
      groupBy: ['product_type'],
      filters: [{ column: 'test-value', operation: 'in', values: ['test-value'] }],
      timeZone: 'test-value',
    } as never;
    const wire =
      bodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      bodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit groupBy', () => {
    const value = {
      startTime: 1577836800000,
      endTime: 1577836800000,
      intervalSeconds: 1,
      filters: [{ column: 'test-value', operation: 'in', values: ['test-value'] }],
      timeZone: 'test-value',
    } as never;
    const wire =
      bodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      bodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit filters', () => {
    const value = {
      startTime: 1577836800000,
      endTime: 1577836800000,
      intervalSeconds: 1,
      groupBy: ['product_type'],
      timeZone: 'test-value',
    } as never;
    const wire =
      bodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      bodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit timeZone', () => {
    const value = {
      startTime: 1577836800000,
      endTime: 1577836800000,
      intervalSeconds: 1,
      groupBy: ['product_type'],
      filters: [{ column: 'test-value', operation: 'in', values: ['test-value'] }],
    } as never;
    const wire =
      bodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      bodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric startTime', () => {
    const value = {
      startTime: 'not-a-number',
      endTime: 1577836800000,
      intervalSeconds: 1,
      groupBy: ['product_type'],
      filters: [{ column: 'test-value', operation: 'in', values: ['test-value'] }],
      timeZone: 'test-value',
    } as unknown;
    expect(() =>
      bodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePostRequest.jsonOrThrow(
        value,
      ),
    ).toThrow();
  });
});
