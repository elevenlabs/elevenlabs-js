import { describe, it, expect } from '@jest/globals';
import {
  retryPolicy,
  retryPolicyRequest,
  retryPolicyResponse,
} from '../../../../src/api/types/RetryPolicy';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('RetryPolicy', () => {
  it('round-trips fully populated', () => {
    const value = {
      retryDelaySeconds: 1,
      maxShortRetries: 0,
      maxTotalCalls: 1,
      maxCallbacks: 0,
      maxRedirects: 0,
      intervalPlacement: 'start',
      rotateStepSeconds: 1,
      maxConsecutiveFailuresPerNumber: 1,
    } as never;
    const wire = retryPolicyRequest.jsonOrThrow(value);
    const roundTripped = retryPolicyResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit retryDelaySeconds', () => {
    const value = {
      maxShortRetries: 0,
      maxTotalCalls: 1,
      maxCallbacks: 0,
      maxRedirects: 0,
      intervalPlacement: 'start',
      rotateStepSeconds: 1,
      maxConsecutiveFailuresPerNumber: 1,
    } as never;
    const wire = retryPolicyRequest.jsonOrThrow(value);
    const roundTripped = retryPolicyResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit maxShortRetries', () => {
    const value = {
      retryDelaySeconds: 1,
      maxTotalCalls: 1,
      maxCallbacks: 0,
      maxRedirects: 0,
      intervalPlacement: 'start',
      rotateStepSeconds: 1,
      maxConsecutiveFailuresPerNumber: 1,
    } as never;
    const wire = retryPolicyRequest.jsonOrThrow(value);
    const roundTripped = retryPolicyResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit maxTotalCalls', () => {
    const value = {
      retryDelaySeconds: 1,
      maxShortRetries: 0,
      maxCallbacks: 0,
      maxRedirects: 0,
      intervalPlacement: 'start',
      rotateStepSeconds: 1,
      maxConsecutiveFailuresPerNumber: 1,
    } as never;
    const wire = retryPolicyRequest.jsonOrThrow(value);
    const roundTripped = retryPolicyResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit maxCallbacks', () => {
    const value = {
      retryDelaySeconds: 1,
      maxShortRetries: 0,
      maxTotalCalls: 1,
      maxRedirects: 0,
      intervalPlacement: 'start',
      rotateStepSeconds: 1,
      maxConsecutiveFailuresPerNumber: 1,
    } as never;
    const wire = retryPolicyRequest.jsonOrThrow(value);
    const roundTripped = retryPolicyResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit maxRedirects', () => {
    const value = {
      retryDelaySeconds: 1,
      maxShortRetries: 0,
      maxTotalCalls: 1,
      maxCallbacks: 0,
      intervalPlacement: 'start',
      rotateStepSeconds: 1,
      maxConsecutiveFailuresPerNumber: 1,
    } as never;
    const wire = retryPolicyRequest.jsonOrThrow(value);
    const roundTripped = retryPolicyResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit intervalPlacement', () => {
    const value = {
      retryDelaySeconds: 1,
      maxShortRetries: 0,
      maxTotalCalls: 1,
      maxCallbacks: 0,
      maxRedirects: 0,
      rotateStepSeconds: 1,
      maxConsecutiveFailuresPerNumber: 1,
    } as never;
    const wire = retryPolicyRequest.jsonOrThrow(value);
    const roundTripped = retryPolicyResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit rotateStepSeconds', () => {
    const value = {
      retryDelaySeconds: 1,
      maxShortRetries: 0,
      maxTotalCalls: 1,
      maxCallbacks: 0,
      maxRedirects: 0,
      intervalPlacement: 'start',
      maxConsecutiveFailuresPerNumber: 1,
    } as never;
    const wire = retryPolicyRequest.jsonOrThrow(value);
    const roundTripped = retryPolicyResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit maxConsecutiveFailuresPerNumber', () => {
    const value = {
      retryDelaySeconds: 1,
      maxShortRetries: 0,
      maxTotalCalls: 1,
      maxCallbacks: 0,
      maxRedirects: 0,
      intervalPlacement: 'start',
      rotateStepSeconds: 1,
    } as never;
    const wire = retryPolicyRequest.jsonOrThrow(value);
    const roundTripped = retryPolicyResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
