import { describe, it, expect } from '@jest/globals';
import {
  sfxSourceContext,
  sfxSourceContextRequest,
  sfxSourceContextResponse,
} from '../../../../src/api/types/SfxSourceContext';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SfxSourceContext', () => {
  it('round-trips fully populated', () => {
    const value = {
      soundGenerationHistoryItemId: 'test-value',
      text: 'test-value',
      generationConfig: { key: {} },
    } as never;
    const wire = sfxSourceContextRequest.jsonOrThrow(value);
    const roundTripped = sfxSourceContextResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit soundGenerationHistoryItemId', () => {
    const value = { text: 'test-value', generationConfig: { key: {} } } as never;
    const wire = sfxSourceContextRequest.jsonOrThrow(value);
    const roundTripped = sfxSourceContextResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit text', () => {
    const value = {
      soundGenerationHistoryItemId: 'test-value',
      generationConfig: { key: {} },
    } as never;
    const wire = sfxSourceContextRequest.jsonOrThrow(value);
    const roundTripped = sfxSourceContextResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit generationConfig', () => {
    const value = { soundGenerationHistoryItemId: 'test-value', text: 'test-value' } as never;
    const wire = sfxSourceContextRequest.jsonOrThrow(value);
    const roundTripped = sfxSourceContextResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
