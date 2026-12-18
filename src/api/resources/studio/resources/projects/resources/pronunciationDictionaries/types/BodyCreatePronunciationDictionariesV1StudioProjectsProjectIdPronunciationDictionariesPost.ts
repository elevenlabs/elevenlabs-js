import * as core from '../../../../../../../../core';
import {
  PronunciationDictionaryVersionLocator,
  pronunciationDictionaryVersionLocator,
} from '../../../../../../../types/PronunciationDictionaryVersionLocator';

export interface BodyCreatePronunciationDictionariesV1StudioProjectsProjectIdPronunciationDictionariesPost {
  /** A list of pronunciation dictionary locators (pronunciation_dictionary_id, version_id) encoded as a list of JSON strings for pronunciation dictionaries to be applied to the text. A list of json encoded strings is required as adding projects may occur through formData as opposed to jsonBody. To specify multiple dictionaries use multiple --form lines in your curl, such as --form 'pronunciation_dictionary_locators="{\"pronunciation_dictionary_id\":\"Vmd4Zor6fplcA7WrINey\",\"version_id\":\"hRPaxjlTdR7wFMhV4w0b\"}"' --form 'pronunciation_dictionary_locators="{\"pronunciation_dictionary_id\":\"JzWtcGQMJ6bnlWwyMo7e\",\"version_id\":\"lbmwxiLu4q6txYxgdZqn\"}"'. */
  pronunciationDictionaryLocators: PronunciationDictionaryVersionLocator[];
  /** This will automatically mark text in this project for reconversion when the new dictionary applies or the old one no longer does. */
  invalidateAffectedText?: boolean;
}
/**
 * zurg schema for the BodyCreatePronunciationDictionariesV1StudioProjectsProjectIdPronunciationDictionariesPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyCreatePronunciationDictionariesV1StudioProjectsProjectIdPronunciationDictionariesPost: core.serialization.Schema<
  any,
  BodyCreatePronunciationDictionariesV1StudioProjectsProjectIdPronunciationDictionariesPost
> = core.serialization.object({
  pronunciationDictionaryLocators: core.serialization.property(
    'pronunciation_dictionary_locators',
    core.serialization.list(core.serialization.lazy(() => pronunciationDictionaryVersionLocator)),
  ),
  invalidateAffectedText: core.serialization.property(
    'invalidate_affected_text',
    core.serialization.boolean().optional(),
  ),
});
export const pronunciationDictionariesV1StudioProjectsProjectIdPronunciationDictionariesPostResponse =
  bodyCreatePronunciationDictionariesV1StudioProjectsProjectIdPronunciationDictionariesPost;
export const pronunciationDictionariesV1StudioProjectsProjectIdPronunciationDictionariesPostRequest =
  bodyCreatePronunciationDictionariesV1StudioProjectsProjectIdPronunciationDictionariesPost;
