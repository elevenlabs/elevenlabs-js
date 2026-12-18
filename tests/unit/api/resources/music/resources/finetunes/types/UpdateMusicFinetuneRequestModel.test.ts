import { describe, it, expect } from '@jest/globals';
import {
  updateMusicFinetuneRequestModel,
  updateMusicFinetuneRequestModelRequest,
  updateMusicFinetuneRequestModelResponse,
} from '../../../../../../../../src/api/resources/music/resources/finetunes/types/UpdateMusicFinetuneRequestModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('UpdateMusicFinetuneRequestModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      name: 'test-value',
      tags: ['test-value'],
      primaryGenre: 'test-value',
      visibility: 'private',
    } as never;
    const wire = updateMusicFinetuneRequestModelRequest.jsonOrThrow(value);
    const roundTripped = updateMusicFinetuneRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit name', () => {
    const value = {
      tags: ['test-value'],
      primaryGenre: 'test-value',
      visibility: 'private',
    } as never;
    const wire = updateMusicFinetuneRequestModelRequest.jsonOrThrow(value);
    const roundTripped = updateMusicFinetuneRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit tags', () => {
    const value = {
      name: 'test-value',
      primaryGenre: 'test-value',
      visibility: 'private',
    } as never;
    const wire = updateMusicFinetuneRequestModelRequest.jsonOrThrow(value);
    const roundTripped = updateMusicFinetuneRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit primaryGenre', () => {
    const value = { name: 'test-value', tags: ['test-value'], visibility: 'private' } as never;
    const wire = updateMusicFinetuneRequestModelRequest.jsonOrThrow(value);
    const roundTripped = updateMusicFinetuneRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit visibility', () => {
    const value = { name: 'test-value', tags: ['test-value'], primaryGenre: 'test-value' } as never;
    const wire = updateMusicFinetuneRequestModelRequest.jsonOrThrow(value);
    const roundTripped = updateMusicFinetuneRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
