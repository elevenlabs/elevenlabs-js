import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { pronunciationDictionaryVersionResponseModelPermissionOnResource } from '../../api/types/PronunciationDictionaryVersionResponseModelPermissionOnResource';

export const PronunciationDictionaryVersionResponseModelPermissionOnResource: core.serialization.Schema<
  PronunciationDictionaryVersionResponseModelPermissionOnResource.Raw,
  ElevenLabs.PronunciationDictionaryVersionResponseModelPermissionOnResource
> = pronunciationDictionaryVersionResponseModelPermissionOnResource;

export declare namespace PronunciationDictionaryVersionResponseModelPermissionOnResource {
  export type Raw = 'admin' | 'editor' | 'commenter' | 'viewer';
}
