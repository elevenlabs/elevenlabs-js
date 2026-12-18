import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  pronunciationDictionariesV1StudioProjectsProjectIdPronunciationDictionariesPostRequest,
  pronunciationDictionariesV1StudioProjectsProjectIdPronunciationDictionariesPostResponse,
} from '../../../../../../../../api/resources/studio/resources/projects/resources/pronunciationDictionaries/types/BodyCreatePronunciationDictionariesV1StudioProjectsProjectIdPronunciationDictionariesPost';
import type { PronunciationDictionaryVersionLocator } from '../../../../../../../types/PronunciationDictionaryVersionLocator';

export const BodyCreatePronunciationDictionariesV1StudioProjectsProjectIdPronunciationDictionariesPost: core.serialization.Schema<
  BodyCreatePronunciationDictionariesV1StudioProjectsProjectIdPronunciationDictionariesPost.Raw,
  ElevenLabs.studio.projects.pronunciationDictionaries.BodyCreatePronunciationDictionariesV1StudioProjectsProjectIdPronunciationDictionariesPost
> = pronunciationDictionariesV1StudioProjectsProjectIdPronunciationDictionariesPostResponse;

export declare namespace BodyCreatePronunciationDictionariesV1StudioProjectsProjectIdPronunciationDictionariesPost {
  export interface Raw {
    pronunciation_dictionary_locators: PronunciationDictionaryVersionLocator.Raw[];
    invalidate_affected_text?: boolean | null;
  }
}
