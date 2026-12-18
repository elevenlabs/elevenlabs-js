import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  bodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostRequest,
  bodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostResponse,
} from '../../../../api/resources/pronunciationDictionaries/types/BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPost';
import type { BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostRulesItem } from './BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostRulesItem';
import type { BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostWorkspaceAccess } from './BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostWorkspaceAccess';

export const BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPost: core.serialization.Schema<
  BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPost.Raw,
  ElevenLabs.pronunciationDictionaries.BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPost
> = bodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostResponse;

export declare namespace BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPost {
  export interface Raw {
    rules: BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostRulesItem.Raw[];
    name: string;
    description?: string | null;
    workspace_access?: BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostWorkspaceAccess.Raw | null;
  }
}
