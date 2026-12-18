import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { addPronunciationDictionaryResponseModelPermissionOnResource } from '../../api/types/AddPronunciationDictionaryResponseModelPermissionOnResource';

export const AddPronunciationDictionaryResponseModelPermissionOnResource: core.serialization.Schema<
  AddPronunciationDictionaryResponseModelPermissionOnResource.Raw,
  ElevenLabs.AddPronunciationDictionaryResponseModelPermissionOnResource
> = addPronunciationDictionaryResponseModelPermissionOnResource;

export declare namespace AddPronunciationDictionaryResponseModelPermissionOnResource {
  export type Raw = 'admin' | 'editor' | 'commenter' | 'viewer';
}
