import { describe, it, expect } from '@jest/globals';
import {
  workspaceAnalyticsQueryResponseModelRowsItemItem,
  workspaceAnalyticsQueryResponseModelRowsItemItemRequest,
  workspaceAnalyticsQueryResponseModelRowsItemItemResponse,
} from '../../../../src/api/types/WorkspaceAnalyticsQueryResponseModelRowsItemItem';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WorkspaceAnalyticsQueryResponseModelRowsItemItem', () => {
  it('accepts branch: 0', () => {
    const value = 'test-value' as never;
    expect(() =>
      workspaceAnalyticsQueryResponseModelRowsItemItemResponse.parseOrThrow(
        workspaceAnalyticsQueryResponseModelRowsItemItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: 1', () => {
    const value = 1 as never;
    expect(() =>
      workspaceAnalyticsQueryResponseModelRowsItemItemResponse.parseOrThrow(
        workspaceAnalyticsQueryResponseModelRowsItemItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: 2', () => {
    const value = 1 as never;
    expect(() =>
      workspaceAnalyticsQueryResponseModelRowsItemItemResponse.parseOrThrow(
        workspaceAnalyticsQueryResponseModelRowsItemItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: 3', () => {
    const value = true as never;
    expect(() =>
      workspaceAnalyticsQueryResponseModelRowsItemItemResponse.parseOrThrow(
        workspaceAnalyticsQueryResponseModelRowsItemItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: 4', () => {
    const value = new Date('2024-01-01T00:00:00.000Z') as never;
    expect(() =>
      workspaceAnalyticsQueryResponseModelRowsItemItemResponse.parseOrThrow(
        workspaceAnalyticsQueryResponseModelRowsItemItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
