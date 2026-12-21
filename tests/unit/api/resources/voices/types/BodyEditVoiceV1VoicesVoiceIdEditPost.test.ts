import { describe, it, expect } from '@jest/globals';
import {
  bodyEditVoiceV1VoicesVoiceIdEditPost,
  bodyEditVoiceV1VoicesVoiceIdEditPostRequest,
  bodyEditVoiceV1VoicesVoiceIdEditPostResponse,
} from '../../../../../../src/api/resources/voices/types/BodyEditVoiceV1VoicesVoiceIdEditPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyEditVoiceV1VoicesVoiceIdEditPost', () => {
  it('round-trips fully populated', () => {
    const value = {
      name: 'test-value',
      files: [new ArrayBuffer(0)],
      removeBackgroundNoise: true,
      description: 'test-value',
      labels: { key: 'test-value' },
      moderateMetadata: true,
    } as never;
    const wire = bodyEditVoiceV1VoicesVoiceIdEditPostRequest.jsonOrThrow(value);
    const roundTripped = bodyEditVoiceV1VoicesVoiceIdEditPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit files', () => {
    const value = {
      name: 'test-value',
      removeBackgroundNoise: true,
      description: 'test-value',
      labels: { key: 'test-value' },
      moderateMetadata: true,
    } as never;
    const wire = bodyEditVoiceV1VoicesVoiceIdEditPostRequest.jsonOrThrow(value);
    const roundTripped = bodyEditVoiceV1VoicesVoiceIdEditPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit removeBackgroundNoise', () => {
    const value = {
      name: 'test-value',
      files: [new ArrayBuffer(0)],
      description: 'test-value',
      labels: { key: 'test-value' },
      moderateMetadata: true,
    } as never;
    const wire = bodyEditVoiceV1VoicesVoiceIdEditPostRequest.jsonOrThrow(value);
    const roundTripped = bodyEditVoiceV1VoicesVoiceIdEditPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit description', () => {
    const value = {
      name: 'test-value',
      files: [new ArrayBuffer(0)],
      removeBackgroundNoise: true,
      labels: { key: 'test-value' },
      moderateMetadata: true,
    } as never;
    const wire = bodyEditVoiceV1VoicesVoiceIdEditPostRequest.jsonOrThrow(value);
    const roundTripped = bodyEditVoiceV1VoicesVoiceIdEditPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit labels', () => {
    const value = {
      name: 'test-value',
      files: [new ArrayBuffer(0)],
      removeBackgroundNoise: true,
      description: 'test-value',
      moderateMetadata: true,
    } as never;
    const wire = bodyEditVoiceV1VoicesVoiceIdEditPostRequest.jsonOrThrow(value);
    const roundTripped = bodyEditVoiceV1VoicesVoiceIdEditPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit moderateMetadata', () => {
    const value = {
      name: 'test-value',
      files: [new ArrayBuffer(0)],
      removeBackgroundNoise: true,
      description: 'test-value',
      labels: { key: 'test-value' },
    } as never;
    const wire = bodyEditVoiceV1VoicesVoiceIdEditPostRequest.jsonOrThrow(value);
    const roundTripped = bodyEditVoiceV1VoicesVoiceIdEditPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string name', () => {
    const value = {
      name: 42,
      files: [new ArrayBuffer(0)],
      removeBackgroundNoise: true,
      description: 'test-value',
      labels: { key: 'test-value' },
      moderateMetadata: true,
    } as unknown;
    expect(() => bodyEditVoiceV1VoicesVoiceIdEditPostRequest.jsonOrThrow(value)).toThrow();
  });
});
