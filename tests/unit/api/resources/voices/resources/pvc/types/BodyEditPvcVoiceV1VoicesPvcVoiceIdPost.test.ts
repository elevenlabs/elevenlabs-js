import { describe, it, expect } from '@jest/globals';
import {
  bodyEditPvcVoiceV1VoicesPvcVoiceIdPost,
  bodyEditPvcVoiceV1VoicesPvcVoiceIdPostRequest,
  bodyEditPvcVoiceV1VoicesPvcVoiceIdPostResponse,
} from '../../../../../../../../src/api/resources/voices/resources/pvc/types/BodyEditPvcVoiceV1VoicesPvcVoiceIdPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyEditPvcVoiceV1VoicesPvcVoiceIdPost', () => {
  it('round-trips fully populated', () => {
    const value = {
      name: 'test-value',
      language: 'test-value',
      description: 'test-value',
      labels: { key: 'test-value' },
    } as never;
    const wire = bodyEditPvcVoiceV1VoicesPvcVoiceIdPostRequest.jsonOrThrow(value);
    const roundTripped = bodyEditPvcVoiceV1VoicesPvcVoiceIdPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit name', () => {
    const value = {
      language: 'test-value',
      description: 'test-value',
      labels: { key: 'test-value' },
    } as never;
    const wire = bodyEditPvcVoiceV1VoicesPvcVoiceIdPostRequest.jsonOrThrow(value);
    const roundTripped = bodyEditPvcVoiceV1VoicesPvcVoiceIdPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit language', () => {
    const value = {
      name: 'test-value',
      description: 'test-value',
      labels: { key: 'test-value' },
    } as never;
    const wire = bodyEditPvcVoiceV1VoicesPvcVoiceIdPostRequest.jsonOrThrow(value);
    const roundTripped = bodyEditPvcVoiceV1VoicesPvcVoiceIdPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit description', () => {
    const value = {
      name: 'test-value',
      language: 'test-value',
      labels: { key: 'test-value' },
    } as never;
    const wire = bodyEditPvcVoiceV1VoicesPvcVoiceIdPostRequest.jsonOrThrow(value);
    const roundTripped = bodyEditPvcVoiceV1VoicesPvcVoiceIdPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit labels', () => {
    const value = {
      name: 'test-value',
      language: 'test-value',
      description: 'test-value',
    } as never;
    const wire = bodyEditPvcVoiceV1VoicesPvcVoiceIdPostRequest.jsonOrThrow(value);
    const roundTripped = bodyEditPvcVoiceV1VoicesPvcVoiceIdPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
