import { describe, it, expect } from '@jest/globals';
import {
  captionStyleTemplateModel,
  captionStyleTemplateModelRequest,
  captionStyleTemplateModelResponse,
} from '../../../../src/api/types/CaptionStyleTemplateModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CaptionStyleTemplateModel', () => {
  it('round-trips fully populated', () => {
    const value = { key: 'test-value', label: 'test-value', requiresHighFps: true } as never;
    const wire = captionStyleTemplateModelRequest.jsonOrThrow(value);
    const roundTripped = captionStyleTemplateModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit requiresHighFps', () => {
    const value = { key: 'test-value', label: 'test-value' } as never;
    const wire = captionStyleTemplateModelRequest.jsonOrThrow(value);
    const roundTripped = captionStyleTemplateModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string key', () => {
    const value = { key: 42, label: 'test-value', requiresHighFps: true } as unknown;
    expect(() => captionStyleTemplateModelRequest.jsonOrThrow(value)).toThrow();
  });
});
