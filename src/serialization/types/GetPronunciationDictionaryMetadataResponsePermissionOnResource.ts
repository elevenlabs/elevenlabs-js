import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { getPronunciationDictionaryMetadataResponsePermissionOnResource } from '../../api/types/GetPronunciationDictionaryMetadataResponsePermissionOnResource';

export const GetPronunciationDictionaryMetadataResponsePermissionOnResource: core.serialization.Schema<
  GetPronunciationDictionaryMetadataResponsePermissionOnResource.Raw,
  ElevenLabs.GetPronunciationDictionaryMetadataResponsePermissionOnResource
> = getPronunciationDictionaryMetadataResponsePermissionOnResource;

export declare namespace GetPronunciationDictionaryMetadataResponsePermissionOnResource {
  export type Raw = 'admin' | 'editor' | 'commenter' | 'viewer';
}
