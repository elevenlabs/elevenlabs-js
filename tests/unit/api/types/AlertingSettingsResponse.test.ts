import { describe, it, expect } from '@jest/globals';
import {
  alertingSettingsResponse_3,
  alertingSettingsResponseRequest,
  alertingSettingsResponseResponse,
} from '../../../../src/api/types/AlertingSettingsResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AlertingSettingsResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      monitorConfigs: {
        key: {
          enabled: true,
          threshold: 0,
          relativeIncreaseThreshold: 0,
          minFailureCount: 1,
          minHistoryBucketCount: 1,
          minSampleCount: 1,
          suspectTriggerThreshold: 1,
          autoResolveAfterInactiveMinutes: 1,
        },
      },
      autoResolveAfterInactiveMinutes: 1,
      environments: ['test-value'],
      notifiers: [{ webhookId: 'test-value', type: 'webhook' }],
    } as never;
    const wire = alertingSettingsResponseRequest.jsonOrThrow(value);
    const roundTripped = alertingSettingsResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit monitorConfigs', () => {
    const value = {
      autoResolveAfterInactiveMinutes: 1,
      environments: ['test-value'],
      notifiers: [{ webhookId: 'test-value', type: 'webhook' }],
    } as never;
    const wire = alertingSettingsResponseRequest.jsonOrThrow(value);
    const roundTripped = alertingSettingsResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit autoResolveAfterInactiveMinutes', () => {
    const value = {
      monitorConfigs: {
        key: {
          enabled: true,
          threshold: 0,
          relativeIncreaseThreshold: 0,
          minFailureCount: 1,
          minHistoryBucketCount: 1,
          minSampleCount: 1,
          suspectTriggerThreshold: 1,
          autoResolveAfterInactiveMinutes: 1,
        },
      },
      environments: ['test-value'],
      notifiers: [{ webhookId: 'test-value', type: 'webhook' }],
    } as never;
    const wire = alertingSettingsResponseRequest.jsonOrThrow(value);
    const roundTripped = alertingSettingsResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit environments', () => {
    const value = {
      monitorConfigs: {
        key: {
          enabled: true,
          threshold: 0,
          relativeIncreaseThreshold: 0,
          minFailureCount: 1,
          minHistoryBucketCount: 1,
          minSampleCount: 1,
          suspectTriggerThreshold: 1,
          autoResolveAfterInactiveMinutes: 1,
        },
      },
      autoResolveAfterInactiveMinutes: 1,
      notifiers: [{ webhookId: 'test-value', type: 'webhook' }],
    } as never;
    const wire = alertingSettingsResponseRequest.jsonOrThrow(value);
    const roundTripped = alertingSettingsResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit notifiers', () => {
    const value = {
      monitorConfigs: {
        key: {
          enabled: true,
          threshold: 0,
          relativeIncreaseThreshold: 0,
          minFailureCount: 1,
          minHistoryBucketCount: 1,
          minSampleCount: 1,
          suspectTriggerThreshold: 1,
          autoResolveAfterInactiveMinutes: 1,
        },
      },
      autoResolveAfterInactiveMinutes: 1,
      environments: ['test-value'],
    } as never;
    const wire = alertingSettingsResponseRequest.jsonOrThrow(value);
    const roundTripped = alertingSettingsResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
