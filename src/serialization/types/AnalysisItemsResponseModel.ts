import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  analysisItemsResponseModelRequest,
  analysisItemsResponseModelResponse,
} from '../../api/types/AnalysisItemsResponseModel';
import type { AnalysisItemResponseModel } from './AnalysisItemResponseModel';

export const AnalysisItemsResponseModel: core.serialization.Schema<
  AnalysisItemsResponseModel.Raw,
  ElevenLabs.AnalysisItemsResponseModel
> = analysisItemsResponseModelResponse;

export declare namespace AnalysisItemsResponseModel {
  export interface Raw {
    analysis_items: AnalysisItemResponseModel.Raw[];
    next_cursor?: string | null;
    has_more: boolean;
  }
}
