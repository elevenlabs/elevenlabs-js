import { describe, it, expect } from '@jest/globals';
import {
  bodyCreateStudioProjectV1StudioProjectsPost,
  bodyCreateStudioProjectV1StudioProjectsPostRequest,
  bodyCreateStudioProjectV1StudioProjectsPostResponse,
} from '../../../../../../../../src/api/resources/studio/resources/projects/types/BodyCreateStudioProjectV1StudioProjectsPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyCreateStudioProjectV1StudioProjectsPost', () => {
  it('round-trips fully populated', () => {
    const value = {
      name: 'test-value',
      defaultTitleVoiceId: 'test-value',
      defaultParagraphVoiceId: 'test-value',
      defaultModelId: 'test-value',
      fromUrl: 'test-value',
      fromDocument: new ArrayBuffer(0),
      fromContentJson: 'test-value',
      qualityPreset: 'standard',
      title: 'test-value',
      author: 'test-value',
      description: 'test-value',
      genres: ['test-value'],
      targetAudience: 'children',
      language: 'test-value',
      contentType: 'test-value',
      originalPublicationDate: 'test-value',
      matureContent: true,
      isbnNumber: 'test-value',
      acxVolumeNormalization: true,
      volumeNormalization: true,
      pronunciationDictionaryLocators: ['test-value'],
      callbackUrl: 'test-value',
      fiction: 'fiction',
      applyTextNormalization: 'auto',
      autoConvert: true,
      autoAssignVoices: true,
      sourceType: 'blank',
      voiceSettings: ['test-value'],
      createPublishingRead: true,
    } as never;
    const wire = bodyCreateStudioProjectV1StudioProjectsPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreateStudioProjectV1StudioProjectsPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit defaultTitleVoiceId', () => {
    const value = {
      name: 'test-value',
      defaultParagraphVoiceId: 'test-value',
      defaultModelId: 'test-value',
      fromUrl: 'test-value',
      fromDocument: new ArrayBuffer(0),
      fromContentJson: 'test-value',
      qualityPreset: 'standard',
      title: 'test-value',
      author: 'test-value',
      description: 'test-value',
      genres: ['test-value'],
      targetAudience: 'children',
      language: 'test-value',
      contentType: 'test-value',
      originalPublicationDate: 'test-value',
      matureContent: true,
      isbnNumber: 'test-value',
      acxVolumeNormalization: true,
      volumeNormalization: true,
      pronunciationDictionaryLocators: ['test-value'],
      callbackUrl: 'test-value',
      fiction: 'fiction',
      applyTextNormalization: 'auto',
      autoConvert: true,
      autoAssignVoices: true,
      sourceType: 'blank',
      voiceSettings: ['test-value'],
      createPublishingRead: true,
    } as never;
    const wire = bodyCreateStudioProjectV1StudioProjectsPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreateStudioProjectV1StudioProjectsPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit defaultParagraphVoiceId', () => {
    const value = {
      name: 'test-value',
      defaultTitleVoiceId: 'test-value',
      defaultModelId: 'test-value',
      fromUrl: 'test-value',
      fromDocument: new ArrayBuffer(0),
      fromContentJson: 'test-value',
      qualityPreset: 'standard',
      title: 'test-value',
      author: 'test-value',
      description: 'test-value',
      genres: ['test-value'],
      targetAudience: 'children',
      language: 'test-value',
      contentType: 'test-value',
      originalPublicationDate: 'test-value',
      matureContent: true,
      isbnNumber: 'test-value',
      acxVolumeNormalization: true,
      volumeNormalization: true,
      pronunciationDictionaryLocators: ['test-value'],
      callbackUrl: 'test-value',
      fiction: 'fiction',
      applyTextNormalization: 'auto',
      autoConvert: true,
      autoAssignVoices: true,
      sourceType: 'blank',
      voiceSettings: ['test-value'],
      createPublishingRead: true,
    } as never;
    const wire = bodyCreateStudioProjectV1StudioProjectsPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreateStudioProjectV1StudioProjectsPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit defaultModelId', () => {
    const value = {
      name: 'test-value',
      defaultTitleVoiceId: 'test-value',
      defaultParagraphVoiceId: 'test-value',
      fromUrl: 'test-value',
      fromDocument: new ArrayBuffer(0),
      fromContentJson: 'test-value',
      qualityPreset: 'standard',
      title: 'test-value',
      author: 'test-value',
      description: 'test-value',
      genres: ['test-value'],
      targetAudience: 'children',
      language: 'test-value',
      contentType: 'test-value',
      originalPublicationDate: 'test-value',
      matureContent: true,
      isbnNumber: 'test-value',
      acxVolumeNormalization: true,
      volumeNormalization: true,
      pronunciationDictionaryLocators: ['test-value'],
      callbackUrl: 'test-value',
      fiction: 'fiction',
      applyTextNormalization: 'auto',
      autoConvert: true,
      autoAssignVoices: true,
      sourceType: 'blank',
      voiceSettings: ['test-value'],
      createPublishingRead: true,
    } as never;
    const wire = bodyCreateStudioProjectV1StudioProjectsPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreateStudioProjectV1StudioProjectsPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit fromUrl', () => {
    const value = {
      name: 'test-value',
      defaultTitleVoiceId: 'test-value',
      defaultParagraphVoiceId: 'test-value',
      defaultModelId: 'test-value',
      fromDocument: new ArrayBuffer(0),
      fromContentJson: 'test-value',
      qualityPreset: 'standard',
      title: 'test-value',
      author: 'test-value',
      description: 'test-value',
      genres: ['test-value'],
      targetAudience: 'children',
      language: 'test-value',
      contentType: 'test-value',
      originalPublicationDate: 'test-value',
      matureContent: true,
      isbnNumber: 'test-value',
      acxVolumeNormalization: true,
      volumeNormalization: true,
      pronunciationDictionaryLocators: ['test-value'],
      callbackUrl: 'test-value',
      fiction: 'fiction',
      applyTextNormalization: 'auto',
      autoConvert: true,
      autoAssignVoices: true,
      sourceType: 'blank',
      voiceSettings: ['test-value'],
      createPublishingRead: true,
    } as never;
    const wire = bodyCreateStudioProjectV1StudioProjectsPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreateStudioProjectV1StudioProjectsPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit fromDocument', () => {
    const value = {
      name: 'test-value',
      defaultTitleVoiceId: 'test-value',
      defaultParagraphVoiceId: 'test-value',
      defaultModelId: 'test-value',
      fromUrl: 'test-value',
      fromContentJson: 'test-value',
      qualityPreset: 'standard',
      title: 'test-value',
      author: 'test-value',
      description: 'test-value',
      genres: ['test-value'],
      targetAudience: 'children',
      language: 'test-value',
      contentType: 'test-value',
      originalPublicationDate: 'test-value',
      matureContent: true,
      isbnNumber: 'test-value',
      acxVolumeNormalization: true,
      volumeNormalization: true,
      pronunciationDictionaryLocators: ['test-value'],
      callbackUrl: 'test-value',
      fiction: 'fiction',
      applyTextNormalization: 'auto',
      autoConvert: true,
      autoAssignVoices: true,
      sourceType: 'blank',
      voiceSettings: ['test-value'],
      createPublishingRead: true,
    } as never;
    const wire = bodyCreateStudioProjectV1StudioProjectsPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreateStudioProjectV1StudioProjectsPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit fromContentJson', () => {
    const value = {
      name: 'test-value',
      defaultTitleVoiceId: 'test-value',
      defaultParagraphVoiceId: 'test-value',
      defaultModelId: 'test-value',
      fromUrl: 'test-value',
      fromDocument: new ArrayBuffer(0),
      qualityPreset: 'standard',
      title: 'test-value',
      author: 'test-value',
      description: 'test-value',
      genres: ['test-value'],
      targetAudience: 'children',
      language: 'test-value',
      contentType: 'test-value',
      originalPublicationDate: 'test-value',
      matureContent: true,
      isbnNumber: 'test-value',
      acxVolumeNormalization: true,
      volumeNormalization: true,
      pronunciationDictionaryLocators: ['test-value'],
      callbackUrl: 'test-value',
      fiction: 'fiction',
      applyTextNormalization: 'auto',
      autoConvert: true,
      autoAssignVoices: true,
      sourceType: 'blank',
      voiceSettings: ['test-value'],
      createPublishingRead: true,
    } as never;
    const wire = bodyCreateStudioProjectV1StudioProjectsPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreateStudioProjectV1StudioProjectsPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit qualityPreset', () => {
    const value = {
      name: 'test-value',
      defaultTitleVoiceId: 'test-value',
      defaultParagraphVoiceId: 'test-value',
      defaultModelId: 'test-value',
      fromUrl: 'test-value',
      fromDocument: new ArrayBuffer(0),
      fromContentJson: 'test-value',
      title: 'test-value',
      author: 'test-value',
      description: 'test-value',
      genres: ['test-value'],
      targetAudience: 'children',
      language: 'test-value',
      contentType: 'test-value',
      originalPublicationDate: 'test-value',
      matureContent: true,
      isbnNumber: 'test-value',
      acxVolumeNormalization: true,
      volumeNormalization: true,
      pronunciationDictionaryLocators: ['test-value'],
      callbackUrl: 'test-value',
      fiction: 'fiction',
      applyTextNormalization: 'auto',
      autoConvert: true,
      autoAssignVoices: true,
      sourceType: 'blank',
      voiceSettings: ['test-value'],
      createPublishingRead: true,
    } as never;
    const wire = bodyCreateStudioProjectV1StudioProjectsPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreateStudioProjectV1StudioProjectsPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit title', () => {
    const value = {
      name: 'test-value',
      defaultTitleVoiceId: 'test-value',
      defaultParagraphVoiceId: 'test-value',
      defaultModelId: 'test-value',
      fromUrl: 'test-value',
      fromDocument: new ArrayBuffer(0),
      fromContentJson: 'test-value',
      qualityPreset: 'standard',
      author: 'test-value',
      description: 'test-value',
      genres: ['test-value'],
      targetAudience: 'children',
      language: 'test-value',
      contentType: 'test-value',
      originalPublicationDate: 'test-value',
      matureContent: true,
      isbnNumber: 'test-value',
      acxVolumeNormalization: true,
      volumeNormalization: true,
      pronunciationDictionaryLocators: ['test-value'],
      callbackUrl: 'test-value',
      fiction: 'fiction',
      applyTextNormalization: 'auto',
      autoConvert: true,
      autoAssignVoices: true,
      sourceType: 'blank',
      voiceSettings: ['test-value'],
      createPublishingRead: true,
    } as never;
    const wire = bodyCreateStudioProjectV1StudioProjectsPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreateStudioProjectV1StudioProjectsPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit author', () => {
    const value = {
      name: 'test-value',
      defaultTitleVoiceId: 'test-value',
      defaultParagraphVoiceId: 'test-value',
      defaultModelId: 'test-value',
      fromUrl: 'test-value',
      fromDocument: new ArrayBuffer(0),
      fromContentJson: 'test-value',
      qualityPreset: 'standard',
      title: 'test-value',
      description: 'test-value',
      genres: ['test-value'],
      targetAudience: 'children',
      language: 'test-value',
      contentType: 'test-value',
      originalPublicationDate: 'test-value',
      matureContent: true,
      isbnNumber: 'test-value',
      acxVolumeNormalization: true,
      volumeNormalization: true,
      pronunciationDictionaryLocators: ['test-value'],
      callbackUrl: 'test-value',
      fiction: 'fiction',
      applyTextNormalization: 'auto',
      autoConvert: true,
      autoAssignVoices: true,
      sourceType: 'blank',
      voiceSettings: ['test-value'],
      createPublishingRead: true,
    } as never;
    const wire = bodyCreateStudioProjectV1StudioProjectsPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreateStudioProjectV1StudioProjectsPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit description', () => {
    const value = {
      name: 'test-value',
      defaultTitleVoiceId: 'test-value',
      defaultParagraphVoiceId: 'test-value',
      defaultModelId: 'test-value',
      fromUrl: 'test-value',
      fromDocument: new ArrayBuffer(0),
      fromContentJson: 'test-value',
      qualityPreset: 'standard',
      title: 'test-value',
      author: 'test-value',
      genres: ['test-value'],
      targetAudience: 'children',
      language: 'test-value',
      contentType: 'test-value',
      originalPublicationDate: 'test-value',
      matureContent: true,
      isbnNumber: 'test-value',
      acxVolumeNormalization: true,
      volumeNormalization: true,
      pronunciationDictionaryLocators: ['test-value'],
      callbackUrl: 'test-value',
      fiction: 'fiction',
      applyTextNormalization: 'auto',
      autoConvert: true,
      autoAssignVoices: true,
      sourceType: 'blank',
      voiceSettings: ['test-value'],
      createPublishingRead: true,
    } as never;
    const wire = bodyCreateStudioProjectV1StudioProjectsPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreateStudioProjectV1StudioProjectsPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit genres', () => {
    const value = {
      name: 'test-value',
      defaultTitleVoiceId: 'test-value',
      defaultParagraphVoiceId: 'test-value',
      defaultModelId: 'test-value',
      fromUrl: 'test-value',
      fromDocument: new ArrayBuffer(0),
      fromContentJson: 'test-value',
      qualityPreset: 'standard',
      title: 'test-value',
      author: 'test-value',
      description: 'test-value',
      targetAudience: 'children',
      language: 'test-value',
      contentType: 'test-value',
      originalPublicationDate: 'test-value',
      matureContent: true,
      isbnNumber: 'test-value',
      acxVolumeNormalization: true,
      volumeNormalization: true,
      pronunciationDictionaryLocators: ['test-value'],
      callbackUrl: 'test-value',
      fiction: 'fiction',
      applyTextNormalization: 'auto',
      autoConvert: true,
      autoAssignVoices: true,
      sourceType: 'blank',
      voiceSettings: ['test-value'],
      createPublishingRead: true,
    } as never;
    const wire = bodyCreateStudioProjectV1StudioProjectsPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreateStudioProjectV1StudioProjectsPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit targetAudience', () => {
    const value = {
      name: 'test-value',
      defaultTitleVoiceId: 'test-value',
      defaultParagraphVoiceId: 'test-value',
      defaultModelId: 'test-value',
      fromUrl: 'test-value',
      fromDocument: new ArrayBuffer(0),
      fromContentJson: 'test-value',
      qualityPreset: 'standard',
      title: 'test-value',
      author: 'test-value',
      description: 'test-value',
      genres: ['test-value'],
      language: 'test-value',
      contentType: 'test-value',
      originalPublicationDate: 'test-value',
      matureContent: true,
      isbnNumber: 'test-value',
      acxVolumeNormalization: true,
      volumeNormalization: true,
      pronunciationDictionaryLocators: ['test-value'],
      callbackUrl: 'test-value',
      fiction: 'fiction',
      applyTextNormalization: 'auto',
      autoConvert: true,
      autoAssignVoices: true,
      sourceType: 'blank',
      voiceSettings: ['test-value'],
      createPublishingRead: true,
    } as never;
    const wire = bodyCreateStudioProjectV1StudioProjectsPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreateStudioProjectV1StudioProjectsPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit language', () => {
    const value = {
      name: 'test-value',
      defaultTitleVoiceId: 'test-value',
      defaultParagraphVoiceId: 'test-value',
      defaultModelId: 'test-value',
      fromUrl: 'test-value',
      fromDocument: new ArrayBuffer(0),
      fromContentJson: 'test-value',
      qualityPreset: 'standard',
      title: 'test-value',
      author: 'test-value',
      description: 'test-value',
      genres: ['test-value'],
      targetAudience: 'children',
      contentType: 'test-value',
      originalPublicationDate: 'test-value',
      matureContent: true,
      isbnNumber: 'test-value',
      acxVolumeNormalization: true,
      volumeNormalization: true,
      pronunciationDictionaryLocators: ['test-value'],
      callbackUrl: 'test-value',
      fiction: 'fiction',
      applyTextNormalization: 'auto',
      autoConvert: true,
      autoAssignVoices: true,
      sourceType: 'blank',
      voiceSettings: ['test-value'],
      createPublishingRead: true,
    } as never;
    const wire = bodyCreateStudioProjectV1StudioProjectsPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreateStudioProjectV1StudioProjectsPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit contentType', () => {
    const value = {
      name: 'test-value',
      defaultTitleVoiceId: 'test-value',
      defaultParagraphVoiceId: 'test-value',
      defaultModelId: 'test-value',
      fromUrl: 'test-value',
      fromDocument: new ArrayBuffer(0),
      fromContentJson: 'test-value',
      qualityPreset: 'standard',
      title: 'test-value',
      author: 'test-value',
      description: 'test-value',
      genres: ['test-value'],
      targetAudience: 'children',
      language: 'test-value',
      originalPublicationDate: 'test-value',
      matureContent: true,
      isbnNumber: 'test-value',
      acxVolumeNormalization: true,
      volumeNormalization: true,
      pronunciationDictionaryLocators: ['test-value'],
      callbackUrl: 'test-value',
      fiction: 'fiction',
      applyTextNormalization: 'auto',
      autoConvert: true,
      autoAssignVoices: true,
      sourceType: 'blank',
      voiceSettings: ['test-value'],
      createPublishingRead: true,
    } as never;
    const wire = bodyCreateStudioProjectV1StudioProjectsPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreateStudioProjectV1StudioProjectsPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit originalPublicationDate', () => {
    const value = {
      name: 'test-value',
      defaultTitleVoiceId: 'test-value',
      defaultParagraphVoiceId: 'test-value',
      defaultModelId: 'test-value',
      fromUrl: 'test-value',
      fromDocument: new ArrayBuffer(0),
      fromContentJson: 'test-value',
      qualityPreset: 'standard',
      title: 'test-value',
      author: 'test-value',
      description: 'test-value',
      genres: ['test-value'],
      targetAudience: 'children',
      language: 'test-value',
      contentType: 'test-value',
      matureContent: true,
      isbnNumber: 'test-value',
      acxVolumeNormalization: true,
      volumeNormalization: true,
      pronunciationDictionaryLocators: ['test-value'],
      callbackUrl: 'test-value',
      fiction: 'fiction',
      applyTextNormalization: 'auto',
      autoConvert: true,
      autoAssignVoices: true,
      sourceType: 'blank',
      voiceSettings: ['test-value'],
      createPublishingRead: true,
    } as never;
    const wire = bodyCreateStudioProjectV1StudioProjectsPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreateStudioProjectV1StudioProjectsPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit matureContent', () => {
    const value = {
      name: 'test-value',
      defaultTitleVoiceId: 'test-value',
      defaultParagraphVoiceId: 'test-value',
      defaultModelId: 'test-value',
      fromUrl: 'test-value',
      fromDocument: new ArrayBuffer(0),
      fromContentJson: 'test-value',
      qualityPreset: 'standard',
      title: 'test-value',
      author: 'test-value',
      description: 'test-value',
      genres: ['test-value'],
      targetAudience: 'children',
      language: 'test-value',
      contentType: 'test-value',
      originalPublicationDate: 'test-value',
      isbnNumber: 'test-value',
      acxVolumeNormalization: true,
      volumeNormalization: true,
      pronunciationDictionaryLocators: ['test-value'],
      callbackUrl: 'test-value',
      fiction: 'fiction',
      applyTextNormalization: 'auto',
      autoConvert: true,
      autoAssignVoices: true,
      sourceType: 'blank',
      voiceSettings: ['test-value'],
      createPublishingRead: true,
    } as never;
    const wire = bodyCreateStudioProjectV1StudioProjectsPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreateStudioProjectV1StudioProjectsPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit isbnNumber', () => {
    const value = {
      name: 'test-value',
      defaultTitleVoiceId: 'test-value',
      defaultParagraphVoiceId: 'test-value',
      defaultModelId: 'test-value',
      fromUrl: 'test-value',
      fromDocument: new ArrayBuffer(0),
      fromContentJson: 'test-value',
      qualityPreset: 'standard',
      title: 'test-value',
      author: 'test-value',
      description: 'test-value',
      genres: ['test-value'],
      targetAudience: 'children',
      language: 'test-value',
      contentType: 'test-value',
      originalPublicationDate: 'test-value',
      matureContent: true,
      acxVolumeNormalization: true,
      volumeNormalization: true,
      pronunciationDictionaryLocators: ['test-value'],
      callbackUrl: 'test-value',
      fiction: 'fiction',
      applyTextNormalization: 'auto',
      autoConvert: true,
      autoAssignVoices: true,
      sourceType: 'blank',
      voiceSettings: ['test-value'],
      createPublishingRead: true,
    } as never;
    const wire = bodyCreateStudioProjectV1StudioProjectsPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreateStudioProjectV1StudioProjectsPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit acxVolumeNormalization', () => {
    const value = {
      name: 'test-value',
      defaultTitleVoiceId: 'test-value',
      defaultParagraphVoiceId: 'test-value',
      defaultModelId: 'test-value',
      fromUrl: 'test-value',
      fromDocument: new ArrayBuffer(0),
      fromContentJson: 'test-value',
      qualityPreset: 'standard',
      title: 'test-value',
      author: 'test-value',
      description: 'test-value',
      genres: ['test-value'],
      targetAudience: 'children',
      language: 'test-value',
      contentType: 'test-value',
      originalPublicationDate: 'test-value',
      matureContent: true,
      isbnNumber: 'test-value',
      volumeNormalization: true,
      pronunciationDictionaryLocators: ['test-value'],
      callbackUrl: 'test-value',
      fiction: 'fiction',
      applyTextNormalization: 'auto',
      autoConvert: true,
      autoAssignVoices: true,
      sourceType: 'blank',
      voiceSettings: ['test-value'],
      createPublishingRead: true,
    } as never;
    const wire = bodyCreateStudioProjectV1StudioProjectsPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreateStudioProjectV1StudioProjectsPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit volumeNormalization', () => {
    const value = {
      name: 'test-value',
      defaultTitleVoiceId: 'test-value',
      defaultParagraphVoiceId: 'test-value',
      defaultModelId: 'test-value',
      fromUrl: 'test-value',
      fromDocument: new ArrayBuffer(0),
      fromContentJson: 'test-value',
      qualityPreset: 'standard',
      title: 'test-value',
      author: 'test-value',
      description: 'test-value',
      genres: ['test-value'],
      targetAudience: 'children',
      language: 'test-value',
      contentType: 'test-value',
      originalPublicationDate: 'test-value',
      matureContent: true,
      isbnNumber: 'test-value',
      acxVolumeNormalization: true,
      pronunciationDictionaryLocators: ['test-value'],
      callbackUrl: 'test-value',
      fiction: 'fiction',
      applyTextNormalization: 'auto',
      autoConvert: true,
      autoAssignVoices: true,
      sourceType: 'blank',
      voiceSettings: ['test-value'],
      createPublishingRead: true,
    } as never;
    const wire = bodyCreateStudioProjectV1StudioProjectsPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreateStudioProjectV1StudioProjectsPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit pronunciationDictionaryLocators', () => {
    const value = {
      name: 'test-value',
      defaultTitleVoiceId: 'test-value',
      defaultParagraphVoiceId: 'test-value',
      defaultModelId: 'test-value',
      fromUrl: 'test-value',
      fromDocument: new ArrayBuffer(0),
      fromContentJson: 'test-value',
      qualityPreset: 'standard',
      title: 'test-value',
      author: 'test-value',
      description: 'test-value',
      genres: ['test-value'],
      targetAudience: 'children',
      language: 'test-value',
      contentType: 'test-value',
      originalPublicationDate: 'test-value',
      matureContent: true,
      isbnNumber: 'test-value',
      acxVolumeNormalization: true,
      volumeNormalization: true,
      callbackUrl: 'test-value',
      fiction: 'fiction',
      applyTextNormalization: 'auto',
      autoConvert: true,
      autoAssignVoices: true,
      sourceType: 'blank',
      voiceSettings: ['test-value'],
      createPublishingRead: true,
    } as never;
    const wire = bodyCreateStudioProjectV1StudioProjectsPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreateStudioProjectV1StudioProjectsPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit callbackUrl', () => {
    const value = {
      name: 'test-value',
      defaultTitleVoiceId: 'test-value',
      defaultParagraphVoiceId: 'test-value',
      defaultModelId: 'test-value',
      fromUrl: 'test-value',
      fromDocument: new ArrayBuffer(0),
      fromContentJson: 'test-value',
      qualityPreset: 'standard',
      title: 'test-value',
      author: 'test-value',
      description: 'test-value',
      genres: ['test-value'],
      targetAudience: 'children',
      language: 'test-value',
      contentType: 'test-value',
      originalPublicationDate: 'test-value',
      matureContent: true,
      isbnNumber: 'test-value',
      acxVolumeNormalization: true,
      volumeNormalization: true,
      pronunciationDictionaryLocators: ['test-value'],
      fiction: 'fiction',
      applyTextNormalization: 'auto',
      autoConvert: true,
      autoAssignVoices: true,
      sourceType: 'blank',
      voiceSettings: ['test-value'],
      createPublishingRead: true,
    } as never;
    const wire = bodyCreateStudioProjectV1StudioProjectsPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreateStudioProjectV1StudioProjectsPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit fiction', () => {
    const value = {
      name: 'test-value',
      defaultTitleVoiceId: 'test-value',
      defaultParagraphVoiceId: 'test-value',
      defaultModelId: 'test-value',
      fromUrl: 'test-value',
      fromDocument: new ArrayBuffer(0),
      fromContentJson: 'test-value',
      qualityPreset: 'standard',
      title: 'test-value',
      author: 'test-value',
      description: 'test-value',
      genres: ['test-value'],
      targetAudience: 'children',
      language: 'test-value',
      contentType: 'test-value',
      originalPublicationDate: 'test-value',
      matureContent: true,
      isbnNumber: 'test-value',
      acxVolumeNormalization: true,
      volumeNormalization: true,
      pronunciationDictionaryLocators: ['test-value'],
      callbackUrl: 'test-value',
      applyTextNormalization: 'auto',
      autoConvert: true,
      autoAssignVoices: true,
      sourceType: 'blank',
      voiceSettings: ['test-value'],
      createPublishingRead: true,
    } as never;
    const wire = bodyCreateStudioProjectV1StudioProjectsPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreateStudioProjectV1StudioProjectsPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit applyTextNormalization', () => {
    const value = {
      name: 'test-value',
      defaultTitleVoiceId: 'test-value',
      defaultParagraphVoiceId: 'test-value',
      defaultModelId: 'test-value',
      fromUrl: 'test-value',
      fromDocument: new ArrayBuffer(0),
      fromContentJson: 'test-value',
      qualityPreset: 'standard',
      title: 'test-value',
      author: 'test-value',
      description: 'test-value',
      genres: ['test-value'],
      targetAudience: 'children',
      language: 'test-value',
      contentType: 'test-value',
      originalPublicationDate: 'test-value',
      matureContent: true,
      isbnNumber: 'test-value',
      acxVolumeNormalization: true,
      volumeNormalization: true,
      pronunciationDictionaryLocators: ['test-value'],
      callbackUrl: 'test-value',
      fiction: 'fiction',
      autoConvert: true,
      autoAssignVoices: true,
      sourceType: 'blank',
      voiceSettings: ['test-value'],
      createPublishingRead: true,
    } as never;
    const wire = bodyCreateStudioProjectV1StudioProjectsPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreateStudioProjectV1StudioProjectsPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit autoConvert', () => {
    const value = {
      name: 'test-value',
      defaultTitleVoiceId: 'test-value',
      defaultParagraphVoiceId: 'test-value',
      defaultModelId: 'test-value',
      fromUrl: 'test-value',
      fromDocument: new ArrayBuffer(0),
      fromContentJson: 'test-value',
      qualityPreset: 'standard',
      title: 'test-value',
      author: 'test-value',
      description: 'test-value',
      genres: ['test-value'],
      targetAudience: 'children',
      language: 'test-value',
      contentType: 'test-value',
      originalPublicationDate: 'test-value',
      matureContent: true,
      isbnNumber: 'test-value',
      acxVolumeNormalization: true,
      volumeNormalization: true,
      pronunciationDictionaryLocators: ['test-value'],
      callbackUrl: 'test-value',
      fiction: 'fiction',
      applyTextNormalization: 'auto',
      autoAssignVoices: true,
      sourceType: 'blank',
      voiceSettings: ['test-value'],
      createPublishingRead: true,
    } as never;
    const wire = bodyCreateStudioProjectV1StudioProjectsPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreateStudioProjectV1StudioProjectsPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string name', () => {
    const value = {
      name: 42,
      defaultTitleVoiceId: 'test-value',
      defaultParagraphVoiceId: 'test-value',
      defaultModelId: 'test-value',
      fromUrl: 'test-value',
      fromDocument: new ArrayBuffer(0),
      fromContentJson: 'test-value',
      qualityPreset: 'standard',
      title: 'test-value',
      author: 'test-value',
      description: 'test-value',
      genres: ['test-value'],
      targetAudience: 'children',
      language: 'test-value',
      contentType: 'test-value',
      originalPublicationDate: 'test-value',
      matureContent: true,
      isbnNumber: 'test-value',
      acxVolumeNormalization: true,
      volumeNormalization: true,
      pronunciationDictionaryLocators: ['test-value'],
      callbackUrl: 'test-value',
      fiction: 'fiction',
      applyTextNormalization: 'auto',
      autoConvert: true,
      autoAssignVoices: true,
      sourceType: 'blank',
      voiceSettings: ['test-value'],
      createPublishingRead: true,
    } as unknown;
    expect(() => bodyCreateStudioProjectV1StudioProjectsPostRequest.jsonOrThrow(value)).toThrow();
  });
});
