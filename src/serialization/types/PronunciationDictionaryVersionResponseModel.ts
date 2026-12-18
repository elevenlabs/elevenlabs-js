import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  pronunciationDictionaryVersionResponseModelRequest,
  pronunciationDictionaryVersionResponseModelResponse,
} from '../../api/types/PronunciationDictionaryVersionResponseModel';
import type { PronunciationDictionaryVersionResponseModelPermissionOnResource } from './PronunciationDictionaryVersionResponseModelPermissionOnResource';

export const PronunciationDictionaryVersionResponseModel: core.serialization.Schema<
  PronunciationDictionaryVersionResponseModel.Raw,
  ElevenLabs.PronunciationDictionaryVersionResponseModel
> = pronunciationDictionaryVersionResponseModelResponse;

export declare namespace PronunciationDictionaryVersionResponseModel {
  export interface Raw {
    version_id: string;
    version_rules_num: number;
    pronunciation_dictionary_id: string;
    dictionary_name: string;
    version_name: string;
    permission_on_resource: PronunciationDictionaryVersionResponseModelPermissionOnResource.Raw | null;
    created_by: string;
    creation_time_unix: number;
    archived_time_unix?: number | null;
  }
}
