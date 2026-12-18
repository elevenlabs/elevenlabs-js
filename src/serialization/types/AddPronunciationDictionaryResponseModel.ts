import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  addPronunciationDictionaryResponseModelRequest,
  addPronunciationDictionaryResponseModelResponse,
} from '../../api/types/AddPronunciationDictionaryResponseModel';
import type { AddPronunciationDictionaryResponseModelPermissionOnResource } from './AddPronunciationDictionaryResponseModelPermissionOnResource';

export const AddPronunciationDictionaryResponseModel: core.serialization.Schema<
  AddPronunciationDictionaryResponseModel.Raw,
  ElevenLabs.AddPronunciationDictionaryResponseModel
> = addPronunciationDictionaryResponseModelResponse;

export declare namespace AddPronunciationDictionaryResponseModel {
  export interface Raw {
    id: string;
    name: string;
    created_by: string;
    creation_time_unix: number;
    version_id: string;
    version_rules_num: number;
    description?: string | null;
    permission_on_resource: AddPronunciationDictionaryResponseModelPermissionOnResource.Raw | null;
  }
}
