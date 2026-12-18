import { describe, it, expect } from '@jest/globals';
import {
  contentThresholdGuardrailThreshold,
  contentThresholdGuardrailThresholdRequest,
  contentThresholdGuardrailThresholdResponse,
} from '../../../../src/api/types/ContentThresholdGuardrailThreshold';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ContentThresholdGuardrailThreshold', () => {
  it('accepts branch: 0', () => {
    const value = 1 as never;
    expect(() =>
      contentThresholdGuardrailThresholdResponse.parseOrThrow(
        contentThresholdGuardrailThresholdRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: Threshold2', () => {
    const value = 'low' as never;
    expect(() =>
      contentThresholdGuardrailThresholdResponse.parseOrThrow(
        contentThresholdGuardrailThresholdRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
