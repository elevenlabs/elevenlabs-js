import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getPronunciationDictionaryMetadataResponseRequest,
  getPronunciationDictionaryMetadataResponseResponse,
} from '../../api/types/GetPronunciationDictionaryMetadataResponse';
import type { GetPronunciationDictionaryMetadataResponsePermissionOnResource } from './GetPronunciationDictionaryMetadataResponsePermissionOnResource';

export const GetPronunciationDictionaryMetadataResponse: core.serialization.Schema<
  GetPronunciationDictionaryMetadataResponse.Raw,
  ElevenLabs.GetPronunciationDictionaryMetadataResponse
> = getPronunciationDictionaryMetadataResponseResponse;

export declare namespace GetPronunciationDictionaryMetadataResponse {
  export interface Raw {
    id: string;
    latest_version_id: string;
    latest_version_rules_num: number;
    name: string;
    permission_on_resource: GetPronunciationDictionaryMetadataResponsePermissionOnResource.Raw | null;
    created_by: string;
    creation_time_unix: number;
    archived_time_unix?: number | null;
    description?: string | null;
  }
}
