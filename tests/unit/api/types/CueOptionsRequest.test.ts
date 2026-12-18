import { describe, it, expect } from '@jest/globals';
import {
  cueOptionsRequest,
  cueOptionsRequestRequest,
  cueOptionsRequestResponse,
} from '../../../../src/api/types/CueOptionsRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CueOptionsRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      minDurationMs: 2000,
      maxDurationMs: 4000,
      maxLinesPerCue: 1,
      maxCharsPerLine: 16,
      maxCharsPerS: 15,
      minGapBetweenCuesFrames: 0,
    } as never;
    const wire = cueOptionsRequestRequest.jsonOrThrow(value);
    const roundTripped = cueOptionsRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit minDurationMs', () => {
    const value = {
      maxDurationMs: 4000,
      maxLinesPerCue: 1,
      maxCharsPerLine: 16,
      maxCharsPerS: 15,
      minGapBetweenCuesFrames: 0,
    } as never;
    const wire = cueOptionsRequestRequest.jsonOrThrow(value);
    const roundTripped = cueOptionsRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit maxDurationMs', () => {
    const value = {
      minDurationMs: 2000,
      maxLinesPerCue: 1,
      maxCharsPerLine: 16,
      maxCharsPerS: 15,
      minGapBetweenCuesFrames: 0,
    } as never;
    const wire = cueOptionsRequestRequest.jsonOrThrow(value);
    const roundTripped = cueOptionsRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit maxLinesPerCue', () => {
    const value = {
      minDurationMs: 2000,
      maxDurationMs: 4000,
      maxCharsPerLine: 16,
      maxCharsPerS: 15,
      minGapBetweenCuesFrames: 0,
    } as never;
    const wire = cueOptionsRequestRequest.jsonOrThrow(value);
    const roundTripped = cueOptionsRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit maxCharsPerLine', () => {
    const value = {
      minDurationMs: 2000,
      maxDurationMs: 4000,
      maxLinesPerCue: 1,
      maxCharsPerS: 15,
      minGapBetweenCuesFrames: 0,
    } as never;
    const wire = cueOptionsRequestRequest.jsonOrThrow(value);
    const roundTripped = cueOptionsRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit maxCharsPerS', () => {
    const value = {
      minDurationMs: 2000,
      maxDurationMs: 4000,
      maxLinesPerCue: 1,
      maxCharsPerLine: 16,
      minGapBetweenCuesFrames: 0,
    } as never;
    const wire = cueOptionsRequestRequest.jsonOrThrow(value);
    const roundTripped = cueOptionsRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit minGapBetweenCuesFrames', () => {
    const value = {
      minDurationMs: 2000,
      maxDurationMs: 4000,
      maxLinesPerCue: 1,
      maxCharsPerLine: 16,
      maxCharsPerS: 15,
    } as never;
    const wire = cueOptionsRequestRequest.jsonOrThrow(value);
    const roundTripped = cueOptionsRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
