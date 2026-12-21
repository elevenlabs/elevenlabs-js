import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  bodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromFilePostRequest,
  bodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromFilePostResponse,
} from '../../../../api/resources/pronunciationDictionaries/types/BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromFilePost';
import type { AddPronunciationDictionaryRequestWorkspaceAccess } from './AddPronunciationDictionaryRequestWorkspaceAccess';

export const BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromFilePost: core.serialization.Schema<
  BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromFilePost.Raw,
  ElevenLabs.pronunciationDictionaries.BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromFilePost
> = bodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromFilePostResponse;

export declare namespace BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromFilePost {
  export interface Raw {
    name: string;
    file?: core.file.Uploadable | null;
    description?: string | null;
    workspace_access?: AddPronunciationDictionaryRequestWorkspaceAccess.Raw | null;
  }
}
