import * as core from '../../../../core';
import {
  CreateAudioNativeRequestApplyTextNormalization,
  createAudioNativeRequestApplyTextNormalization,
} from './CreateAudioNativeRequestApplyTextNormalization';

export interface BodyCreatesAudioNativeEnabledProjectV1AudioNativePost {
  /** Project name. */
  name: string;
  /** (Deprecated) Image URL used in the player. If not provided, default image set in the Player settings is used. */
  image?: string;
  /** Author used in the player and inserted at the start of the uploaded article. If not provided, the default author set in the Player settings is used. */
  author?: string;
  /** Title used in the player and inserted at the top of the uploaded article. If not provided, the default title set in the Player settings is used. */
  title?: string;
  /** (Deprecated) Whether to use small player or not. If not provided, default value set in the Player settings is used. */
  small?: boolean;
  /** Text color used in the player. If not provided, default text color set in the Player settings is used. */
  textColor?: string;
  /** Background color used in the player. If not provided, default background color set in the Player settings is used. */
  backgroundColor?: string;
  /** (Deprecated) Specifies for how many minutes to persist the session across page reloads. If not provided, default sessionization set in the Player settings is used. */
  sessionization?: number;
  /** Voice ID used to voice the content. If not provided, default voice ID set in the Player settings is used. */
  voiceId?: string;
  /** TTS Model ID used in the player. If not provided, default model ID set in the Player settings is used. */
  modelId?: string;
  /** Either txt or HTML input file containing the article content. HTML should be formatted as follows '&lt;html&gt;&lt;body&gt;&lt;div&gt;&lt;p&gt;Your content&lt;/p&gt;&lt;h3&gt;More of your content&lt;/h3&gt;&lt;p&gt;Some more of your content&lt;/p&gt;&lt;/div&gt;&lt;/body&gt;&lt;/html&gt;' */
  file?: core.file.Uploadable;
  /** Whether to auto convert the project to audio or not. */
  autoConvert?: boolean;
  /** 
    This parameter controls text normalization with four modes: 'auto', 'on', 'apply_english' and 'off'.
    When set to 'auto', the system will automatically decide whether to apply text normalization
    (e.g., spelling out numbers). With 'on', text normalization will always be applied, while
    with 'off', it will be skipped. 'apply_english' is the same as 'on' but will assume that text is in English.
     */
  applyTextNormalization?: CreateAudioNativeRequestApplyTextNormalization;
  /** A list of pronunciation dictionary locators (pronunciation_dictionary_id, version_id) encoded as a list of JSON strings for pronunciation dictionaries to be applied to the text. A list of json encoded strings is required as adding projects may occur through formData as opposed to jsonBody. To specify multiple dictionaries use multiple --form lines in your curl, such as --form 'pronunciation_dictionary_locators="{\"pronunciation_dictionary_id\":\"Vmd4Zor6fplcA7WrINey\",\"version_id\":\"hRPaxjlTdR7wFMhV4w0b\"}"' --form 'pronunciation_dictionary_locators="{\"pronunciation_dictionary_id\":\"JzWtcGQMJ6bnlWwyMo7e\",\"version_id\":\"lbmwxiLu4q6txYxgdZqn\"}"'. */
  pronunciationDictionaryLocators?: string[];
}
/**
 * zurg schema for the BodyCreatesAudioNativeEnabledProjectV1AudioNativePost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyCreatesAudioNativeEnabledProjectV1AudioNativePost: core.serialization.Schema<
  any,
  BodyCreatesAudioNativeEnabledProjectV1AudioNativePost
> = core.serialization.object({
  name: core.serialization.string(),
  image: core.serialization.string().optional(),
  author: core.serialization.string().optional(),
  title: core.serialization.string().optional(),
  small: core.serialization.boolean().optional(),
  textColor: core.serialization.property('text_color', core.serialization.string().optional()),
  backgroundColor: core.serialization.property(
    'background_color',
    core.serialization.string().optional(),
  ),
  sessionization: core.serialization.number().optional(),
  voiceId: core.serialization.property('voice_id', core.serialization.string().optional()),
  modelId: core.serialization.property('model_id', core.serialization.string().optional()),
  file: (
    core.serialization.unknown() as unknown as core.serialization.Schema<
      core.file.Uploadable,
      core.file.Uploadable
    >
  ).optional(),
  autoConvert: core.serialization.property('auto_convert', core.serialization.boolean().optional()),
  applyTextNormalization: core.serialization.property(
    'apply_text_normalization',
    core.serialization.lazy(() => createAudioNativeRequestApplyTextNormalization).optional(),
  ),
  pronunciationDictionaryLocators: core.serialization.property(
    'pronunciation_dictionary_locators',
    core.serialization.list(core.serialization.string()).optional(),
  ),
});
export const bodyCreatesAudioNativeEnabledProjectV1AudioNativePostResponse =
  bodyCreatesAudioNativeEnabledProjectV1AudioNativePost;
export const bodyCreatesAudioNativeEnabledProjectV1AudioNativePostRequest =
  bodyCreatesAudioNativeEnabledProjectV1AudioNativePost;
