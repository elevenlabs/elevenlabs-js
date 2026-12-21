import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { addPronunciationDictionaryRequestWorkspaceAccess } from '../../../../api/resources/pronunciationDictionaries/types/AddPronunciationDictionaryRequestWorkspaceAccess';

export const AddPronunciationDictionaryRequestWorkspaceAccess: core.serialization.Schema<
  AddPronunciationDictionaryRequestWorkspaceAccess.Raw,
  ElevenLabs.pronunciationDictionaries.AddPronunciationDictionaryRequestWorkspaceAccess
> = addPronunciationDictionaryRequestWorkspaceAccess;

export declare namespace AddPronunciationDictionaryRequestWorkspaceAccess {
  export type Raw = 'admin' | 'editor' | 'commenter' | 'viewer';
}
