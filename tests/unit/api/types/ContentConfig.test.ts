import { describe, it, expect } from '@jest/globals';
import {
  contentConfig,
  contentConfigRequest,
  contentConfigResponse,
} from '../../../../src/api/types/ContentConfig';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ContentConfig', () => {
  it('round-trips fully populated', () => {
    const value = {
      sexual: { isEnabled: true, threshold: 1 },
      violence: { isEnabled: true, threshold: 1 },
      harassment: { isEnabled: true, threshold: 1 },
      selfHarm: { isEnabled: true, threshold: 1 },
      profanity: { isEnabled: true, threshold: 1 },
      religionOrPolitics: { isEnabled: true, threshold: 1 },
      medicalAndLegalInformation: { isEnabled: true, threshold: 1 },
    } as never;
    const wire = contentConfigRequest.jsonOrThrow(value);
    const roundTripped = contentConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sexual', () => {
    const value = {
      violence: { isEnabled: true, threshold: 1 },
      harassment: { isEnabled: true, threshold: 1 },
      selfHarm: { isEnabled: true, threshold: 1 },
      profanity: { isEnabled: true, threshold: 1 },
      religionOrPolitics: { isEnabled: true, threshold: 1 },
      medicalAndLegalInformation: { isEnabled: true, threshold: 1 },
    } as never;
    const wire = contentConfigRequest.jsonOrThrow(value);
    const roundTripped = contentConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit violence', () => {
    const value = {
      sexual: { isEnabled: true, threshold: 1 },
      harassment: { isEnabled: true, threshold: 1 },
      selfHarm: { isEnabled: true, threshold: 1 },
      profanity: { isEnabled: true, threshold: 1 },
      religionOrPolitics: { isEnabled: true, threshold: 1 },
      medicalAndLegalInformation: { isEnabled: true, threshold: 1 },
    } as never;
    const wire = contentConfigRequest.jsonOrThrow(value);
    const roundTripped = contentConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit harassment', () => {
    const value = {
      sexual: { isEnabled: true, threshold: 1 },
      violence: { isEnabled: true, threshold: 1 },
      selfHarm: { isEnabled: true, threshold: 1 },
      profanity: { isEnabled: true, threshold: 1 },
      religionOrPolitics: { isEnabled: true, threshold: 1 },
      medicalAndLegalInformation: { isEnabled: true, threshold: 1 },
    } as never;
    const wire = contentConfigRequest.jsonOrThrow(value);
    const roundTripped = contentConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit selfHarm', () => {
    const value = {
      sexual: { isEnabled: true, threshold: 1 },
      violence: { isEnabled: true, threshold: 1 },
      harassment: { isEnabled: true, threshold: 1 },
      profanity: { isEnabled: true, threshold: 1 },
      religionOrPolitics: { isEnabled: true, threshold: 1 },
      medicalAndLegalInformation: { isEnabled: true, threshold: 1 },
    } as never;
    const wire = contentConfigRequest.jsonOrThrow(value);
    const roundTripped = contentConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit profanity', () => {
    const value = {
      sexual: { isEnabled: true, threshold: 1 },
      violence: { isEnabled: true, threshold: 1 },
      harassment: { isEnabled: true, threshold: 1 },
      selfHarm: { isEnabled: true, threshold: 1 },
      religionOrPolitics: { isEnabled: true, threshold: 1 },
      medicalAndLegalInformation: { isEnabled: true, threshold: 1 },
    } as never;
    const wire = contentConfigRequest.jsonOrThrow(value);
    const roundTripped = contentConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit religionOrPolitics', () => {
    const value = {
      sexual: { isEnabled: true, threshold: 1 },
      violence: { isEnabled: true, threshold: 1 },
      harassment: { isEnabled: true, threshold: 1 },
      selfHarm: { isEnabled: true, threshold: 1 },
      profanity: { isEnabled: true, threshold: 1 },
      medicalAndLegalInformation: { isEnabled: true, threshold: 1 },
    } as never;
    const wire = contentConfigRequest.jsonOrThrow(value);
    const roundTripped = contentConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit medicalAndLegalInformation', () => {
    const value = {
      sexual: { isEnabled: true, threshold: 1 },
      violence: { isEnabled: true, threshold: 1 },
      harassment: { isEnabled: true, threshold: 1 },
      selfHarm: { isEnabled: true, threshold: 1 },
      profanity: { isEnabled: true, threshold: 1 },
      religionOrPolitics: { isEnabled: true, threshold: 1 },
    } as never;
    const wire = contentConfigRequest.jsonOrThrow(value);
    const roundTripped = contentConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
