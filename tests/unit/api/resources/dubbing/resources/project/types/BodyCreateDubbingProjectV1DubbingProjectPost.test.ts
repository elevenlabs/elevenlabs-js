import { describe, it, expect } from '@jest/globals';
import {
  bodyCreateDubbingProjectV1DubbingProjectPost,
  bodyCreateDubbingProjectV1DubbingProjectPostRequest,
  bodyCreateDubbingProjectV1DubbingProjectPostResponse,
} from '../../../../../../../../src/api/resources/dubbing/resources/project/types/BodyCreateDubbingProjectV1DubbingProjectPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyCreateDubbingProjectV1DubbingProjectPost', () => {
  it('round-trips fully populated', () => {
    const value = {
      file: new ArrayBuffer(0),
      sourceUrl: 'test-value',
      reference: 'test-value',
      sourceLanguage: 'test-value',
      modelId: 'dubbing_v1',
      keyterms: ['test-value'],
      webhookIds: ['test-value'],
      targetLanguage: 'test-value',
      priority: 0,
      transcript: new ArrayBuffer(0),
    } as never;
    const wire = bodyCreateDubbingProjectV1DubbingProjectPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreateDubbingProjectV1DubbingProjectPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit file', () => {
    const value = {
      sourceUrl: 'test-value',
      reference: 'test-value',
      sourceLanguage: 'test-value',
      modelId: 'dubbing_v1',
      keyterms: ['test-value'],
      webhookIds: ['test-value'],
      targetLanguage: 'test-value',
      priority: 0,
      transcript: new ArrayBuffer(0),
    } as never;
    const wire = bodyCreateDubbingProjectV1DubbingProjectPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreateDubbingProjectV1DubbingProjectPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sourceUrl', () => {
    const value = {
      file: new ArrayBuffer(0),
      reference: 'test-value',
      sourceLanguage: 'test-value',
      modelId: 'dubbing_v1',
      keyterms: ['test-value'],
      webhookIds: ['test-value'],
      targetLanguage: 'test-value',
      priority: 0,
      transcript: new ArrayBuffer(0),
    } as never;
    const wire = bodyCreateDubbingProjectV1DubbingProjectPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreateDubbingProjectV1DubbingProjectPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit reference', () => {
    const value = {
      file: new ArrayBuffer(0),
      sourceUrl: 'test-value',
      sourceLanguage: 'test-value',
      modelId: 'dubbing_v1',
      keyterms: ['test-value'],
      webhookIds: ['test-value'],
      targetLanguage: 'test-value',
      priority: 0,
      transcript: new ArrayBuffer(0),
    } as never;
    const wire = bodyCreateDubbingProjectV1DubbingProjectPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreateDubbingProjectV1DubbingProjectPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sourceLanguage', () => {
    const value = {
      file: new ArrayBuffer(0),
      sourceUrl: 'test-value',
      reference: 'test-value',
      modelId: 'dubbing_v1',
      keyterms: ['test-value'],
      webhookIds: ['test-value'],
      targetLanguage: 'test-value',
      priority: 0,
      transcript: new ArrayBuffer(0),
    } as never;
    const wire = bodyCreateDubbingProjectV1DubbingProjectPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreateDubbingProjectV1DubbingProjectPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit modelId', () => {
    const value = {
      file: new ArrayBuffer(0),
      sourceUrl: 'test-value',
      reference: 'test-value',
      sourceLanguage: 'test-value',
      keyterms: ['test-value'],
      webhookIds: ['test-value'],
      targetLanguage: 'test-value',
      priority: 0,
      transcript: new ArrayBuffer(0),
    } as never;
    const wire = bodyCreateDubbingProjectV1DubbingProjectPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreateDubbingProjectV1DubbingProjectPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit keyterms', () => {
    const value = {
      file: new ArrayBuffer(0),
      sourceUrl: 'test-value',
      reference: 'test-value',
      sourceLanguage: 'test-value',
      modelId: 'dubbing_v1',
      webhookIds: ['test-value'],
      targetLanguage: 'test-value',
      priority: 0,
      transcript: new ArrayBuffer(0),
    } as never;
    const wire = bodyCreateDubbingProjectV1DubbingProjectPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreateDubbingProjectV1DubbingProjectPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit webhookIds', () => {
    const value = {
      file: new ArrayBuffer(0),
      sourceUrl: 'test-value',
      reference: 'test-value',
      sourceLanguage: 'test-value',
      modelId: 'dubbing_v1',
      keyterms: ['test-value'],
      targetLanguage: 'test-value',
      priority: 0,
      transcript: new ArrayBuffer(0),
    } as never;
    const wire = bodyCreateDubbingProjectV1DubbingProjectPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreateDubbingProjectV1DubbingProjectPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit targetLanguage', () => {
    const value = {
      file: new ArrayBuffer(0),
      sourceUrl: 'test-value',
      reference: 'test-value',
      sourceLanguage: 'test-value',
      modelId: 'dubbing_v1',
      keyterms: ['test-value'],
      webhookIds: ['test-value'],
      priority: 0,
      transcript: new ArrayBuffer(0),
    } as never;
    const wire = bodyCreateDubbingProjectV1DubbingProjectPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreateDubbingProjectV1DubbingProjectPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit priority', () => {
    const value = {
      file: new ArrayBuffer(0),
      sourceUrl: 'test-value',
      reference: 'test-value',
      sourceLanguage: 'test-value',
      modelId: 'dubbing_v1',
      keyterms: ['test-value'],
      webhookIds: ['test-value'],
      targetLanguage: 'test-value',
      transcript: new ArrayBuffer(0),
    } as never;
    const wire = bodyCreateDubbingProjectV1DubbingProjectPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreateDubbingProjectV1DubbingProjectPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit transcript', () => {
    const value = {
      file: new ArrayBuffer(0),
      sourceUrl: 'test-value',
      reference: 'test-value',
      sourceLanguage: 'test-value',
      modelId: 'dubbing_v1',
      keyterms: ['test-value'],
      webhookIds: ['test-value'],
      targetLanguage: 'test-value',
      priority: 0,
    } as never;
    const wire = bodyCreateDubbingProjectV1DubbingProjectPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreateDubbingProjectV1DubbingProjectPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
