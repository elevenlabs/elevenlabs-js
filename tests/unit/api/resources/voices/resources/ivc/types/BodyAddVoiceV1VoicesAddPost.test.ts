import { describe, it, expect } from '@jest/globals';
import {
  bodyAddVoiceV1VoicesAddPost,
  bodyAddVoiceV1VoicesAddPostRequest,
  bodyAddVoiceV1VoicesAddPostResponse,
} from '../../../../../../../../src/api/resources/voices/resources/ivc/types/BodyAddVoiceV1VoicesAddPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyAddVoiceV1VoicesAddPost', () => {
  it('round-trips fully populated', () => {
    const value = {
      name: 'test-value',
      files: [new ArrayBuffer(0)],
      removeBackgroundNoise: true,
      description: 'test-value',
      labels: { key: 'test-value' },
    } as never;
    const wire = bodyAddVoiceV1VoicesAddPostRequest.jsonOrThrow(value);
    const roundTripped = bodyAddVoiceV1VoicesAddPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit removeBackgroundNoise', () => {
    const value = {
      name: 'test-value',
      files: [new ArrayBuffer(0)],
      description: 'test-value',
      labels: { key: 'test-value' },
    } as never;
    const wire = bodyAddVoiceV1VoicesAddPostRequest.jsonOrThrow(value);
    const roundTripped = bodyAddVoiceV1VoicesAddPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit description', () => {
    const value = {
      name: 'test-value',
      files: [new ArrayBuffer(0)],
      removeBackgroundNoise: true,
      labels: { key: 'test-value' },
    } as never;
    const wire = bodyAddVoiceV1VoicesAddPostRequest.jsonOrThrow(value);
    const roundTripped = bodyAddVoiceV1VoicesAddPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit labels', () => {
    const value = {
      name: 'test-value',
      files: [new ArrayBuffer(0)],
      removeBackgroundNoise: true,
      description: 'test-value',
    } as never;
    const wire = bodyAddVoiceV1VoicesAddPostRequest.jsonOrThrow(value);
    const roundTripped = bodyAddVoiceV1VoicesAddPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string name', () => {
    const value = {
      name: 42,
      files: [new ArrayBuffer(0)],
      removeBackgroundNoise: true,
      description: 'test-value',
      labels: { key: 'test-value' },
    } as unknown;
    expect(() => bodyAddVoiceV1VoicesAddPostRequest.jsonOrThrow(value)).toThrow();
  });
});
