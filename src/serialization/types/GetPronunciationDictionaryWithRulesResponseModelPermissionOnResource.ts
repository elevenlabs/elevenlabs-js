import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { getPronunciationDictionaryWithRulesResponseModelPermissionOnResource } from '../../api/types/GetPronunciationDictionaryWithRulesResponseModelPermissionOnResource';

export const GetPronunciationDictionaryWithRulesResponseModelPermissionOnResource: core.serialization.Schema<
  GetPronunciationDictionaryWithRulesResponseModelPermissionOnResource.Raw,
  ElevenLabs.GetPronunciationDictionaryWithRulesResponseModelPermissionOnResource
> = getPronunciationDictionaryWithRulesResponseModelPermissionOnResource;

export declare namespace GetPronunciationDictionaryWithRulesResponseModelPermissionOnResource {
  export type Raw = 'admin' | 'editor' | 'commenter' | 'viewer';
}
