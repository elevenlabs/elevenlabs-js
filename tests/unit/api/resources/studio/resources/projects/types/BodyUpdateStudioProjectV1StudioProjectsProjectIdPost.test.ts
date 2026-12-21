import { describe, it, expect } from '@jest/globals';
import {
  bodyUpdateStudioProjectV1StudioProjectsProjectIdPost,
  bodyUpdateStudioProjectV1StudioProjectsProjectIdPostRequest,
  bodyUpdateStudioProjectV1StudioProjectsProjectIdPostResponse,
} from '../../../../../../../../src/api/resources/studio/resources/projects/types/BodyUpdateStudioProjectV1StudioProjectsProjectIdPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyUpdateStudioProjectV1StudioProjectsProjectIdPost', () => {
  it('round-trips fully populated', () => {
    const value = {
      name: 'test-value',
      defaultTitleVoiceId: 'test-value',
      defaultParagraphVoiceId: 'test-value',
      title: 'test-value',
      author: 'test-value',
      isbnNumber: 'test-value',
      volumeNormalization: true,
    } as never;
    const wire = bodyUpdateStudioProjectV1StudioProjectsProjectIdPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyUpdateStudioProjectV1StudioProjectsProjectIdPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit title', () => {
    const value = {
      name: 'test-value',
      defaultTitleVoiceId: 'test-value',
      defaultParagraphVoiceId: 'test-value',
      author: 'test-value',
      isbnNumber: 'test-value',
      volumeNormalization: true,
    } as never;
    const wire = bodyUpdateStudioProjectV1StudioProjectsProjectIdPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyUpdateStudioProjectV1StudioProjectsProjectIdPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit author', () => {
    const value = {
      name: 'test-value',
      defaultTitleVoiceId: 'test-value',
      defaultParagraphVoiceId: 'test-value',
      title: 'test-value',
      isbnNumber: 'test-value',
      volumeNormalization: true,
    } as never;
    const wire = bodyUpdateStudioProjectV1StudioProjectsProjectIdPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyUpdateStudioProjectV1StudioProjectsProjectIdPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit isbnNumber', () => {
    const value = {
      name: 'test-value',
      defaultTitleVoiceId: 'test-value',
      defaultParagraphVoiceId: 'test-value',
      title: 'test-value',
      author: 'test-value',
      volumeNormalization: true,
    } as never;
    const wire = bodyUpdateStudioProjectV1StudioProjectsProjectIdPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyUpdateStudioProjectV1StudioProjectsProjectIdPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit volumeNormalization', () => {
    const value = {
      name: 'test-value',
      defaultTitleVoiceId: 'test-value',
      defaultParagraphVoiceId: 'test-value',
      title: 'test-value',
      author: 'test-value',
      isbnNumber: 'test-value',
    } as never;
    const wire = bodyUpdateStudioProjectV1StudioProjectsProjectIdPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyUpdateStudioProjectV1StudioProjectsProjectIdPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string name', () => {
    const value = {
      name: 42,
      defaultTitleVoiceId: 'test-value',
      defaultParagraphVoiceId: 'test-value',
      title: 'test-value',
      author: 'test-value',
      isbnNumber: 'test-value',
      volumeNormalization: true,
    } as unknown;
    expect(() =>
      bodyUpdateStudioProjectV1StudioProjectsProjectIdPostRequest.jsonOrThrow(value),
    ).toThrow();
  });
});
