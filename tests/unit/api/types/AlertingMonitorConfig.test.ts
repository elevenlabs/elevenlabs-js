import { describe, it, expect } from '@jest/globals';
import {
  alertingMonitorConfig,
  alertingMonitorConfigRequest,
  alertingMonitorConfigResponse,
} from '../../../../src/api/types/AlertingMonitorConfig';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AlertingMonitorConfig', () => {
  it('round-trips fully populated', () => {
    const value = {
      enabled: true,
      threshold: 0,
      relativeIncreaseThreshold: 0,
      minFailureCount: 1,
      minHistoryBucketCount: 1,
      minSampleCount: 1,
      suspectTriggerThreshold: 1,
      autoResolveAfterInactiveMinutes: 1,
    } as never;
    const wire = alertingMonitorConfigRequest.jsonOrThrow(value);
    const roundTripped = alertingMonitorConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit enabled', () => {
    const value = {
      threshold: 0,
      relativeIncreaseThreshold: 0,
      minFailureCount: 1,
      minHistoryBucketCount: 1,
      minSampleCount: 1,
      suspectTriggerThreshold: 1,
      autoResolveAfterInactiveMinutes: 1,
    } as never;
    const wire = alertingMonitorConfigRequest.jsonOrThrow(value);
    const roundTripped = alertingMonitorConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit threshold', () => {
    const value = {
      enabled: true,
      relativeIncreaseThreshold: 0,
      minFailureCount: 1,
      minHistoryBucketCount: 1,
      minSampleCount: 1,
      suspectTriggerThreshold: 1,
      autoResolveAfterInactiveMinutes: 1,
    } as never;
    const wire = alertingMonitorConfigRequest.jsonOrThrow(value);
    const roundTripped = alertingMonitorConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit relativeIncreaseThreshold', () => {
    const value = {
      enabled: true,
      threshold: 0,
      minFailureCount: 1,
      minHistoryBucketCount: 1,
      minSampleCount: 1,
      suspectTriggerThreshold: 1,
      autoResolveAfterInactiveMinutes: 1,
    } as never;
    const wire = alertingMonitorConfigRequest.jsonOrThrow(value);
    const roundTripped = alertingMonitorConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit minFailureCount', () => {
    const value = {
      enabled: true,
      threshold: 0,
      relativeIncreaseThreshold: 0,
      minHistoryBucketCount: 1,
      minSampleCount: 1,
      suspectTriggerThreshold: 1,
      autoResolveAfterInactiveMinutes: 1,
    } as never;
    const wire = alertingMonitorConfigRequest.jsonOrThrow(value);
    const roundTripped = alertingMonitorConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit minHistoryBucketCount', () => {
    const value = {
      enabled: true,
      threshold: 0,
      relativeIncreaseThreshold: 0,
      minFailureCount: 1,
      minSampleCount: 1,
      suspectTriggerThreshold: 1,
      autoResolveAfterInactiveMinutes: 1,
    } as never;
    const wire = alertingMonitorConfigRequest.jsonOrThrow(value);
    const roundTripped = alertingMonitorConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit minSampleCount', () => {
    const value = {
      enabled: true,
      threshold: 0,
      relativeIncreaseThreshold: 0,
      minFailureCount: 1,
      minHistoryBucketCount: 1,
      suspectTriggerThreshold: 1,
      autoResolveAfterInactiveMinutes: 1,
    } as never;
    const wire = alertingMonitorConfigRequest.jsonOrThrow(value);
    const roundTripped = alertingMonitorConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit suspectTriggerThreshold', () => {
    const value = {
      enabled: true,
      threshold: 0,
      relativeIncreaseThreshold: 0,
      minFailureCount: 1,
      minHistoryBucketCount: 1,
      minSampleCount: 1,
      autoResolveAfterInactiveMinutes: 1,
    } as never;
    const wire = alertingMonitorConfigRequest.jsonOrThrow(value);
    const roundTripped = alertingMonitorConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit autoResolveAfterInactiveMinutes', () => {
    const value = {
      enabled: true,
      threshold: 0,
      relativeIncreaseThreshold: 0,
      minFailureCount: 1,
      minHistoryBucketCount: 1,
      minSampleCount: 1,
      suspectTriggerThreshold: 1,
    } as never;
    const wire = alertingMonitorConfigRequest.jsonOrThrow(value);
    const roundTripped = alertingMonitorConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
