import { describe, it, expect } from '@jest/globals';
import {
  bodyUpdateStudioProjectContentV1StudioProjectsProjectIdContentPost,
  bodyUpdateStudioProjectContentV1StudioProjectsProjectIdContentPostRequest,
  bodyUpdateStudioProjectContentV1StudioProjectsProjectIdContentPostResponse,
} from '../../../../../../../../../../src/api/resources/studio/resources/projects/resources/content/types/BodyUpdateStudioProjectContentV1StudioProjectsProjectIdContentPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyUpdateStudioProjectContentV1StudioProjectsProjectIdContentPost', () => {
  it('round-trips fully populated', () => {
    const value = {
      fromUrl: 'test-value',
      fromDocument: new ArrayBuffer(0),
      fromContentJson: 'test-value',
      autoConvert: true,
    } as never;
    const wire =
      bodyUpdateStudioProjectContentV1StudioProjectsProjectIdContentPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyUpdateStudioProjectContentV1StudioProjectsProjectIdContentPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit fromUrl', () => {
    const value = {
      fromDocument: new ArrayBuffer(0),
      fromContentJson: 'test-value',
      autoConvert: true,
    } as never;
    const wire =
      bodyUpdateStudioProjectContentV1StudioProjectsProjectIdContentPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyUpdateStudioProjectContentV1StudioProjectsProjectIdContentPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit fromDocument', () => {
    const value = {
      fromUrl: 'test-value',
      fromContentJson: 'test-value',
      autoConvert: true,
    } as never;
    const wire =
      bodyUpdateStudioProjectContentV1StudioProjectsProjectIdContentPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyUpdateStudioProjectContentV1StudioProjectsProjectIdContentPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit fromContentJson', () => {
    const value = {
      fromUrl: 'test-value',
      fromDocument: new ArrayBuffer(0),
      autoConvert: true,
    } as never;
    const wire =
      bodyUpdateStudioProjectContentV1StudioProjectsProjectIdContentPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyUpdateStudioProjectContentV1StudioProjectsProjectIdContentPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit autoConvert', () => {
    const value = {
      fromUrl: 'test-value',
      fromDocument: new ArrayBuffer(0),
      fromContentJson: 'test-value',
    } as never;
    const wire =
      bodyUpdateStudioProjectContentV1StudioProjectsProjectIdContentPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyUpdateStudioProjectContentV1StudioProjectsProjectIdContentPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
