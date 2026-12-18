import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  analysisItemResponseModelRequest,
  analysisItemResponseModelResponse,
} from '../../api/types/AnalysisItemResponseModel';
import type { AnalysisItemResponseModelDefinition } from './AnalysisItemResponseModelDefinition';
import type { ResourceAccessInfo } from './ResourceAccessInfo';

export const AnalysisItemResponseModel: core.serialization.Schema<
  AnalysisItemResponseModel.Raw,
  ElevenLabs.AnalysisItemResponseModel
> = analysisItemResponseModelResponse;

export declare namespace AnalysisItemResponseModel {
  export interface Raw {
    id: string;
    definition: AnalysisItemResponseModelDefinition.Raw;
    access_info: ResourceAccessInfo.Raw;
    created_at_unix_secs: number;
    updated_at_unix_secs: number;
    current_version_id: string;
    legacy_source_id?: string | null;
  }
}
