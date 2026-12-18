import * as core from '../../core';
import { SongSection, songSection } from './SongSection';

/**
 * Composition plan for the `music_v1` model. Using this field with any other model will result in an error.
 */
export interface MusicPrompt {
  /** The styles and musical directions that should be present in the entire song. Use English language for best result. */
  positiveGlobalStyles: string[];
  /** The styles and musical directions that should not be present in the entire song. Use English language for best result. */
  negativeGlobalStyles: string[];
  /** The sections of the song. */
  sections: SongSection[];
}
/**
 * zurg schema for the MusicPrompt model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const musicPrompt: core.serialization.Schema<any, MusicPrompt> = core.serialization.object({
  positiveGlobalStyles: core.serialization.property(
    'positive_global_styles',
    core.serialization.list(core.serialization.string()),
  ),
  negativeGlobalStyles: core.serialization.property(
    'negative_global_styles',
    core.serialization.list(core.serialization.string()),
  ),
  sections: core.serialization.list(core.serialization.lazy(() => songSection)),
});
export const musicPromptResponse = musicPrompt;
export const musicPromptRequest = musicPrompt;
