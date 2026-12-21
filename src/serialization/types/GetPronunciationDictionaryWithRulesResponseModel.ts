import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getPronunciationDictionaryWithRulesResponseModelRequest,
  getPronunciationDictionaryWithRulesResponseModelResponse,
} from '../../api/types/GetPronunciationDictionaryWithRulesResponseModel';
import type { GetPronunciationDictionaryWithRulesResponseModelPermissionOnResource } from './GetPronunciationDictionaryWithRulesResponseModelPermissionOnResource';
import type { GetPronunciationDictionaryWithRulesResponseModelRulesItem } from './GetPronunciationDictionaryWithRulesResponseModelRulesItem';

export const GetPronunciationDictionaryWithRulesResponseModel: core.serialization.Schema<
  GetPronunciationDictionaryWithRulesResponseModel.Raw,
  ElevenLabs.GetPronunciationDictionaryWithRulesResponseModel
> = getPronunciationDictionaryWithRulesResponseModelResponse;

export declare namespace GetPronunciationDictionaryWithRulesResponseModel {
  export interface Raw {
    id: string;
    latest_version_id: string;
    latest_version_rules_num: number;
    name: string;
    permission_on_resource: GetPronunciationDictionaryWithRulesResponseModelPermissionOnResource.Raw | null;
    created_by: string;
    creation_time_unix: number;
    archived_time_unix?: number | null;
    description?: string | null;
    rules: GetPronunciationDictionaryWithRulesResponseModelRulesItem.Raw[];
  }
}
