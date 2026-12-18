import * as core from '../../../../core';
import { EditVoiceRequestLabels, editVoiceRequestLabels } from './EditVoiceRequestLabels';

export interface BodyEditVoiceV1VoicesVoiceIdEditPost {
  /** The name that identifies this voice. This will be displayed in the dropdown of the website. */
  name: string;
  /** Audio files to add to the voice */
  files?: core.file.Uploadable[];
  /** If set will remove background noise for voice samples using our audio isolation model. If the samples do not include background noise, it can make the quality worse. */
  removeBackgroundNoise?: boolean;
  /** A description of the voice. */
  description?: string;
  /** Labels for the voice. Keys can be language, accent, gender, or age. */
  labels?: EditVoiceRequestLabels;
  /** Run synchronous LLM moderation over the voice name and description when they change. Has no effect unless the voice_library_metadata_moderation feature flag is enabled for the user. */
  moderateMetadata?: boolean;
}
/**
 * zurg schema for the BodyEditVoiceV1VoicesVoiceIdEditPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyEditVoiceV1VoicesVoiceIdEditPost: core.serialization.Schema<
  any,
  BodyEditVoiceV1VoicesVoiceIdEditPost
> = core.serialization.object({
  name: core.serialization.string(),
  files: core.serialization
    .list(
      core.serialization.unknown() as unknown as core.serialization.Schema<
        core.file.Uploadable,
        core.file.Uploadable
      >,
    )
    .optional(),
  removeBackgroundNoise: core.serialization.property(
    'remove_background_noise',
    core.serialization.boolean().optional(),
  ),
  description: core.serialization.string().optional(),
  labels: core.serialization.lazy(() => editVoiceRequestLabels).optional(),
  moderateMetadata: core.serialization.property(
    'moderate_metadata',
    core.serialization.boolean().optional(),
  ),
});
export const bodyEditVoiceV1VoicesVoiceIdEditPostResponse = bodyEditVoiceV1VoicesVoiceIdEditPost;
export const bodyEditVoiceV1VoicesVoiceIdEditPostRequest = bodyEditVoiceV1VoicesVoiceIdEditPost;
