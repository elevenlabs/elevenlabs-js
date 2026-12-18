import * as core from '../../../../../../core';
import { AddVoiceRequestLabels, addVoiceRequestLabels } from './AddVoiceRequestLabels';

export interface BodyAddVoiceV1VoicesAddPost {
  /** The name that identifies this voice. This will be displayed in the dropdown of the website. */
  name: string;
  /** A list of file paths to audio recordings intended for voice cloning. */
  files: core.file.Uploadable[];
  /** If set will remove background noise for voice samples using our audio isolation model. If the samples do not include background noise, it can make the quality worse. */
  removeBackgroundNoise?: boolean;
  /** A description of the voice. */
  description?: string;
  /** Labels for the voice. Keys can be language, accent, gender, or age. */
  labels?: AddVoiceRequestLabels;
}
/**
 * zurg schema for the BodyAddVoiceV1VoicesAddPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyAddVoiceV1VoicesAddPost: core.serialization.Schema<
  any,
  BodyAddVoiceV1VoicesAddPost
> = core.serialization.object({
  name: core.serialization.string(),
  files: core.serialization.list(
    core.serialization.unknown() as unknown as core.serialization.Schema<
      core.file.Uploadable,
      core.file.Uploadable
    >,
  ),
  removeBackgroundNoise: core.serialization.property(
    'remove_background_noise',
    core.serialization.boolean().optional(),
  ),
  description: core.serialization.string().optional(),
  labels: core.serialization.lazy(() => addVoiceRequestLabels).optional(),
});
export const bodyAddVoiceV1VoicesAddPostResponse = bodyAddVoiceV1VoicesAddPost;
export const bodyAddVoiceV1VoicesAddPostRequest = bodyAddVoiceV1VoicesAddPost;
