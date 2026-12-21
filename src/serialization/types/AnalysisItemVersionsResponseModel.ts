import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  analysisItemVersionsResponseModelRequest,
  analysisItemVersionsResponseModelResponse,
} from '../../api/types/AnalysisItemVersionsResponseModel';
import type { AnalysisItemVersionResponseModel } from './AnalysisItemVersionResponseModel';

export const AnalysisItemVersionsResponseModel: core.serialization.Schema<
  AnalysisItemVersionsResponseModel.Raw,
  ElevenLabs.AnalysisItemVersionsResponseModel
> = analysisItemVersionsResponseModelResponse;

export declare namespace AnalysisItemVersionsResponseModel {
  export interface Raw {
    versions: AnalysisItemVersionResponseModel.Raw[];
    current_version_id: string;
    next_cursor?: string | null;
    has_more: boolean;
  }
}
