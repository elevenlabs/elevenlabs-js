import { describe, it, expect } from '@jest/globals';
import {
  projectExternalAudioResponseModelSourceContext,
  projectExternalAudioResponseModelSourceContextRequest,
  projectExternalAudioResponseModelSourceContextResponse,
} from '../../../../src/api/types/ProjectExternalAudioResponseModelSourceContext';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ProjectExternalAudioResponseModelSourceContext', () => {
  it('accepts branch: SongSourceContext', () => {
    const value = {
      songId: 'test-value',
      chatId: 'test-value',
      title: 'test-value',
      description: 'test-value',
      genres: ['test-value'],
      languages: ['test-value'],
      isExplicit: true,
      bpm: 1,
      generationSettings: { key: {} },
      sourceType: 'song',
    } as never;
    expect(() =>
      projectExternalAudioResponseModelSourceContextResponse.parseOrThrow(
        projectExternalAudioResponseModelSourceContextRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: MusicExploreSongSourceContext', () => {
    const value = {
      musicExploreSongId: 'test-value',
      title: 'test-value',
      description: 'test-value',
      bpm: 1,
      vocals: 'test-value',
      lyrics: 'test-value',
      sourceType: 'music_explore_song',
    } as never;
    expect(() =>
      projectExternalAudioResponseModelSourceContextResponse.parseOrThrow(
        projectExternalAudioResponseModelSourceContextRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: SfxSourceContext', () => {
    const value = {
      soundGenerationHistoryItemId: 'test-value',
      text: 'test-value',
      generationConfig: { key: {} },
      sourceType: 'sfx',
    } as never;
    expect(() =>
      projectExternalAudioResponseModelSourceContextResponse.parseOrThrow(
        projectExternalAudioResponseModelSourceContextRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
