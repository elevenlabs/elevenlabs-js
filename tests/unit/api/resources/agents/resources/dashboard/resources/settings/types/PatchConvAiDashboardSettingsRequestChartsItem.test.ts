import { describe, it, expect } from '@jest/globals';
import {
  patchConvAiDashboardSettingsRequestChartsItem,
  patchConvAiDashboardSettingsRequestChartsItemRequest,
  patchConvAiDashboardSettingsRequestChartsItemResponse,
} from '../../../../../../../../../../src/api/resources/agents/resources/dashboard/resources/settings/types/PatchConvAiDashboardSettingsRequestChartsItem';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('PatchConvAiDashboardSettingsRequestChartsItem', () => {
  it('accepts branch: DashboardCallSuccessChartModel', () => {
    const value = { name: 'test-value', type: 'call_success' } as never;
    expect(() =>
      patchConvAiDashboardSettingsRequestChartsItemResponse.parseOrThrow(
        patchConvAiDashboardSettingsRequestChartsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: DashboardCriteriaChartModel', () => {
    const value = { name: 'test-value', criteriaId: 'test-value', type: 'criteria' } as never;
    expect(() =>
      patchConvAiDashboardSettingsRequestChartsItemResponse.parseOrThrow(
        patchConvAiDashboardSettingsRequestChartsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: DashboardDataCollectionChartModel', () => {
    const value = {
      name: 'test-value',
      dataCollectionId: 'test-value',
      type: 'data_collection',
    } as never;
    expect(() =>
      patchConvAiDashboardSettingsRequestChartsItemResponse.parseOrThrow(
        patchConvAiDashboardSettingsRequestChartsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
