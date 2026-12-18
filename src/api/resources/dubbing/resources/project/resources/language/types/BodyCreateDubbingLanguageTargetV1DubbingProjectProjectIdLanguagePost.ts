import * as core from '../../../../../../../../core';
import {
  DubbingVoiceSettings,
  dubbingVoiceSettings,
} from '../../../../../../../types/DubbingVoiceSettings';

export interface BodyCreateDubbingLanguageTargetV1DubbingProjectProjectIdLanguagePost {
  /** BCP-47 language tag to dub the project into (for example, `fr` or `es-MX`). Must be one of the [languages the project's dubbing model supports](https://elevenlabs.io/docs/help-center/product/dubbing/which-languages-are-supported-in-dubbing), and a region-qualified tag must be one of the supported dialects. */
  targetLanguage: string;
  /** Voice settings applied to every speaker in this language. Omit to use the defaults. */
  voiceSettings?: DubbingVoiceSettings;
  /** Enterprise only. Optional translations to use instead of machine translation. A map from each source segment's `external_id` (or its `id`, if you supplied none) to the translated text; every source segment must be covered exactly once. At most 20,000 entries, totaling at most 4 MiB of text. See [Bring your own transcript](https://elevenlabs.io/docs/eleven-api/guides/how-to/dubbing/bring-your-own-transcript). */
  translations?: Record<string, string>;
}
/**
 * zurg schema for the BodyCreateDubbingLanguageTargetV1DubbingProjectProjectIdLanguagePost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyCreateDubbingLanguageTargetV1DubbingProjectProjectIdLanguagePost: core.serialization.Schema<
  any,
  BodyCreateDubbingLanguageTargetV1DubbingProjectProjectIdLanguagePost
> = core.serialization.object({
  targetLanguage: core.serialization.property('target_language', core.serialization.string()),
  voiceSettings: core.serialization.property(
    'voice_settings',
    core.serialization.lazy(() => dubbingVoiceSettings).optional(),
  ),
  translations: core.serialization
    .record(core.serialization.string(), core.serialization.string())
    .optional(),
});
export const bodyCreateDubbingLanguageTargetV1DubbingProjectProjectIdLanguagePostResponse =
  bodyCreateDubbingLanguageTargetV1DubbingProjectProjectIdLanguagePost;
export const bodyCreateDubbingLanguageTargetV1DubbingProjectProjectIdLanguagePostRequest =
  bodyCreateDubbingLanguageTargetV1DubbingProjectProjectIdLanguagePost;
