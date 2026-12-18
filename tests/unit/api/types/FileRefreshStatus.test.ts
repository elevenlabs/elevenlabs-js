import { describe, it, expect } from '@jest/globals';
import {
  fileRefreshStatus,
  fileRefreshStatusRequest,
  fileRefreshStatusResponse,
} from '../../../../src/api/types/FileRefreshStatus';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('FileRefreshStatus', () => {
  it('round-trips fully populated', () => {
    const value = {
      status: 'queued',
      enqueuedAt: 1,
      startedAt: 1,
      completedAt: 1,
      lastSyncedAt: 1,
      errorMessage: 'test-value',
    } as never;
    const wire = fileRefreshStatusRequest.jsonOrThrow(value);
    const roundTripped = fileRefreshStatusResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit status', () => {
    const value = {
      enqueuedAt: 1,
      startedAt: 1,
      completedAt: 1,
      lastSyncedAt: 1,
      errorMessage: 'test-value',
    } as never;
    const wire = fileRefreshStatusRequest.jsonOrThrow(value);
    const roundTripped = fileRefreshStatusResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit enqueuedAt', () => {
    const value = {
      status: 'queued',
      startedAt: 1,
      completedAt: 1,
      lastSyncedAt: 1,
      errorMessage: 'test-value',
    } as never;
    const wire = fileRefreshStatusRequest.jsonOrThrow(value);
    const roundTripped = fileRefreshStatusResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit startedAt', () => {
    const value = {
      status: 'queued',
      enqueuedAt: 1,
      completedAt: 1,
      lastSyncedAt: 1,
      errorMessage: 'test-value',
    } as never;
    const wire = fileRefreshStatusRequest.jsonOrThrow(value);
    const roundTripped = fileRefreshStatusResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit completedAt', () => {
    const value = {
      status: 'queued',
      enqueuedAt: 1,
      startedAt: 1,
      lastSyncedAt: 1,
      errorMessage: 'test-value',
    } as never;
    const wire = fileRefreshStatusRequest.jsonOrThrow(value);
    const roundTripped = fileRefreshStatusResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit lastSyncedAt', () => {
    const value = {
      status: 'queued',
      enqueuedAt: 1,
      startedAt: 1,
      completedAt: 1,
      errorMessage: 'test-value',
    } as never;
    const wire = fileRefreshStatusRequest.jsonOrThrow(value);
    const roundTripped = fileRefreshStatusResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit errorMessage', () => {
    const value = {
      status: 'queued',
      enqueuedAt: 1,
      startedAt: 1,
      completedAt: 1,
      lastSyncedAt: 1,
    } as never;
    const wire = fileRefreshStatusRequest.jsonOrThrow(value);
    const roundTripped = fileRefreshStatusResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
