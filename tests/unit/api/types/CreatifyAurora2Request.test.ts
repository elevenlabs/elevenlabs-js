import { describe, it, expect } from '@jest/globals';
import {
  creatifyAurora2Request,
  creatifyAurora2RequestRequest,
  creatifyAurora2RequestResponse,
} from '../../../../src/api/types/CreatifyAurora2Request';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CreatifyAurora2Request', () => {
  it('round-trips fully populated', () => {
    const value = {
      webhook: { type: 'all' },
      image: { type: 'generation', generationId: 'test-value' },
      audio: { type: 'generation', generationId: 'test-value' },
      resolution: '480p',
    } as never;
    const wire = creatifyAurora2RequestRequest.jsonOrThrow(value);
    const roundTripped = creatifyAurora2RequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit webhook', () => {
    const value = {
      image: { type: 'generation', generationId: 'test-value' },
      audio: { type: 'generation', generationId: 'test-value' },
      resolution: '480p',
    } as never;
    const wire = creatifyAurora2RequestRequest.jsonOrThrow(value);
    const roundTripped = creatifyAurora2RequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit resolution', () => {
    const value = {
      webhook: { type: 'all' },
      image: { type: 'generation', generationId: 'test-value' },
      audio: { type: 'generation', generationId: 'test-value' },
    } as never;
    const wire = creatifyAurora2RequestRequest.jsonOrThrow(value);
    const roundTripped = creatifyAurora2RequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
