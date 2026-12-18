import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  analysisItemVersionResponseModelRequest,
  analysisItemVersionResponseModelResponse,
} from '../../api/types/AnalysisItemVersionResponseModel';
import type { AnalysisItemVersionResponseModelDefinition } from './AnalysisItemVersionResponseModelDefinition';

export const AnalysisItemVersionResponseModel: core.serialization.Schema<
  AnalysisItemVersionResponseModel.Raw,
  ElevenLabs.AnalysisItemVersionResponseModel
> = analysisItemVersionResponseModelResponse;

export declare namespace AnalysisItemVersionResponseModel {
  export interface Raw {
    id: string;
    version_number: number;
    created_at_unix_secs: number;
    definition: AnalysisItemVersionResponseModelDefinition.Raw;
  }
}
