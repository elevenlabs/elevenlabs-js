import { describe, it, expect } from '@jest/globals';
import {
  moderationConfig,
  moderationConfigRequest,
  moderationConfigResponse,
} from '../../../../src/api/types/ModerationConfig';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ModerationConfig', () => {
  it('round-trips fully populated', () => {
    const value = {
      sexual: { isEnabled: true, threshold: 0 },
      violence: { isEnabled: true, threshold: 0 },
      violenceGraphic: { isEnabled: true, threshold: 0 },
      harassment: { isEnabled: true, threshold: 0 },
      harassmentThreatening: { isEnabled: true, threshold: 0 },
      hate: { isEnabled: true, threshold: 0 },
      hateThreatening: { isEnabled: true, threshold: 0 },
      selfHarmInstructions: { isEnabled: true, threshold: 0 },
      selfHarm: { isEnabled: true, threshold: 0 },
      selfHarmIntent: { isEnabled: true, threshold: 0 },
      sexualMinors: { isEnabled: true, threshold: 0 },
    } as never;
    const wire = moderationConfigRequest.jsonOrThrow(value);
    const roundTripped = moderationConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sexual', () => {
    const value = {
      violence: { isEnabled: true, threshold: 0 },
      violenceGraphic: { isEnabled: true, threshold: 0 },
      harassment: { isEnabled: true, threshold: 0 },
      harassmentThreatening: { isEnabled: true, threshold: 0 },
      hate: { isEnabled: true, threshold: 0 },
      hateThreatening: { isEnabled: true, threshold: 0 },
      selfHarmInstructions: { isEnabled: true, threshold: 0 },
      selfHarm: { isEnabled: true, threshold: 0 },
      selfHarmIntent: { isEnabled: true, threshold: 0 },
      sexualMinors: { isEnabled: true, threshold: 0 },
    } as never;
    const wire = moderationConfigRequest.jsonOrThrow(value);
    const roundTripped = moderationConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit violence', () => {
    const value = {
      sexual: { isEnabled: true, threshold: 0 },
      violenceGraphic: { isEnabled: true, threshold: 0 },
      harassment: { isEnabled: true, threshold: 0 },
      harassmentThreatening: { isEnabled: true, threshold: 0 },
      hate: { isEnabled: true, threshold: 0 },
      hateThreatening: { isEnabled: true, threshold: 0 },
      selfHarmInstructions: { isEnabled: true, threshold: 0 },
      selfHarm: { isEnabled: true, threshold: 0 },
      selfHarmIntent: { isEnabled: true, threshold: 0 },
      sexualMinors: { isEnabled: true, threshold: 0 },
    } as never;
    const wire = moderationConfigRequest.jsonOrThrow(value);
    const roundTripped = moderationConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit violenceGraphic', () => {
    const value = {
      sexual: { isEnabled: true, threshold: 0 },
      violence: { isEnabled: true, threshold: 0 },
      harassment: { isEnabled: true, threshold: 0 },
      harassmentThreatening: { isEnabled: true, threshold: 0 },
      hate: { isEnabled: true, threshold: 0 },
      hateThreatening: { isEnabled: true, threshold: 0 },
      selfHarmInstructions: { isEnabled: true, threshold: 0 },
      selfHarm: { isEnabled: true, threshold: 0 },
      selfHarmIntent: { isEnabled: true, threshold: 0 },
      sexualMinors: { isEnabled: true, threshold: 0 },
    } as never;
    const wire = moderationConfigRequest.jsonOrThrow(value);
    const roundTripped = moderationConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit harassment', () => {
    const value = {
      sexual: { isEnabled: true, threshold: 0 },
      violence: { isEnabled: true, threshold: 0 },
      violenceGraphic: { isEnabled: true, threshold: 0 },
      harassmentThreatening: { isEnabled: true, threshold: 0 },
      hate: { isEnabled: true, threshold: 0 },
      hateThreatening: { isEnabled: true, threshold: 0 },
      selfHarmInstructions: { isEnabled: true, threshold: 0 },
      selfHarm: { isEnabled: true, threshold: 0 },
      selfHarmIntent: { isEnabled: true, threshold: 0 },
      sexualMinors: { isEnabled: true, threshold: 0 },
    } as never;
    const wire = moderationConfigRequest.jsonOrThrow(value);
    const roundTripped = moderationConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit harassmentThreatening', () => {
    const value = {
      sexual: { isEnabled: true, threshold: 0 },
      violence: { isEnabled: true, threshold: 0 },
      violenceGraphic: { isEnabled: true, threshold: 0 },
      harassment: { isEnabled: true, threshold: 0 },
      hate: { isEnabled: true, threshold: 0 },
      hateThreatening: { isEnabled: true, threshold: 0 },
      selfHarmInstructions: { isEnabled: true, threshold: 0 },
      selfHarm: { isEnabled: true, threshold: 0 },
      selfHarmIntent: { isEnabled: true, threshold: 0 },
      sexualMinors: { isEnabled: true, threshold: 0 },
    } as never;
    const wire = moderationConfigRequest.jsonOrThrow(value);
    const roundTripped = moderationConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit hate', () => {
    const value = {
      sexual: { isEnabled: true, threshold: 0 },
      violence: { isEnabled: true, threshold: 0 },
      violenceGraphic: { isEnabled: true, threshold: 0 },
      harassment: { isEnabled: true, threshold: 0 },
      harassmentThreatening: { isEnabled: true, threshold: 0 },
      hateThreatening: { isEnabled: true, threshold: 0 },
      selfHarmInstructions: { isEnabled: true, threshold: 0 },
      selfHarm: { isEnabled: true, threshold: 0 },
      selfHarmIntent: { isEnabled: true, threshold: 0 },
      sexualMinors: { isEnabled: true, threshold: 0 },
    } as never;
    const wire = moderationConfigRequest.jsonOrThrow(value);
    const roundTripped = moderationConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit hateThreatening', () => {
    const value = {
      sexual: { isEnabled: true, threshold: 0 },
      violence: { isEnabled: true, threshold: 0 },
      violenceGraphic: { isEnabled: true, threshold: 0 },
      harassment: { isEnabled: true, threshold: 0 },
      harassmentThreatening: { isEnabled: true, threshold: 0 },
      hate: { isEnabled: true, threshold: 0 },
      selfHarmInstructions: { isEnabled: true, threshold: 0 },
      selfHarm: { isEnabled: true, threshold: 0 },
      selfHarmIntent: { isEnabled: true, threshold: 0 },
      sexualMinors: { isEnabled: true, threshold: 0 },
    } as never;
    const wire = moderationConfigRequest.jsonOrThrow(value);
    const roundTripped = moderationConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit selfHarmInstructions', () => {
    const value = {
      sexual: { isEnabled: true, threshold: 0 },
      violence: { isEnabled: true, threshold: 0 },
      violenceGraphic: { isEnabled: true, threshold: 0 },
      harassment: { isEnabled: true, threshold: 0 },
      harassmentThreatening: { isEnabled: true, threshold: 0 },
      hate: { isEnabled: true, threshold: 0 },
      hateThreatening: { isEnabled: true, threshold: 0 },
      selfHarm: { isEnabled: true, threshold: 0 },
      selfHarmIntent: { isEnabled: true, threshold: 0 },
      sexualMinors: { isEnabled: true, threshold: 0 },
    } as never;
    const wire = moderationConfigRequest.jsonOrThrow(value);
    const roundTripped = moderationConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit selfHarm', () => {
    const value = {
      sexual: { isEnabled: true, threshold: 0 },
      violence: { isEnabled: true, threshold: 0 },
      violenceGraphic: { isEnabled: true, threshold: 0 },
      harassment: { isEnabled: true, threshold: 0 },
      harassmentThreatening: { isEnabled: true, threshold: 0 },
      hate: { isEnabled: true, threshold: 0 },
      hateThreatening: { isEnabled: true, threshold: 0 },
      selfHarmInstructions: { isEnabled: true, threshold: 0 },
      selfHarmIntent: { isEnabled: true, threshold: 0 },
      sexualMinors: { isEnabled: true, threshold: 0 },
    } as never;
    const wire = moderationConfigRequest.jsonOrThrow(value);
    const roundTripped = moderationConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit selfHarmIntent', () => {
    const value = {
      sexual: { isEnabled: true, threshold: 0 },
      violence: { isEnabled: true, threshold: 0 },
      violenceGraphic: { isEnabled: true, threshold: 0 },
      harassment: { isEnabled: true, threshold: 0 },
      harassmentThreatening: { isEnabled: true, threshold: 0 },
      hate: { isEnabled: true, threshold: 0 },
      hateThreatening: { isEnabled: true, threshold: 0 },
      selfHarmInstructions: { isEnabled: true, threshold: 0 },
      selfHarm: { isEnabled: true, threshold: 0 },
      sexualMinors: { isEnabled: true, threshold: 0 },
    } as never;
    const wire = moderationConfigRequest.jsonOrThrow(value);
    const roundTripped = moderationConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sexualMinors', () => {
    const value = {
      sexual: { isEnabled: true, threshold: 0 },
      violence: { isEnabled: true, threshold: 0 },
      violenceGraphic: { isEnabled: true, threshold: 0 },
      harassment: { isEnabled: true, threshold: 0 },
      harassmentThreatening: { isEnabled: true, threshold: 0 },
      hate: { isEnabled: true, threshold: 0 },
      hateThreatening: { isEnabled: true, threshold: 0 },
      selfHarmInstructions: { isEnabled: true, threshold: 0 },
      selfHarm: { isEnabled: true, threshold: 0 },
      selfHarmIntent: { isEnabled: true, threshold: 0 },
    } as never;
    const wire = moderationConfigRequest.jsonOrThrow(value);
    const roundTripped = moderationConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
