import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  analysisItemResponseModelDefinitionRequest,
  analysisItemResponseModelDefinitionResponse,
} from '../../api/types/AnalysisItemResponseModelDefinition';
import type { UserDataCollectionAnalysisItemOutput as _UserDataCollectionAnalysisItemOutput } from './UserDataCollectionAnalysisItemOutput';
import type { UserEvaluationAnalysisItem as _UserEvaluationAnalysisItem } from './UserEvaluationAnalysisItem';

export const AnalysisItemResponseModelDefinition: core.serialization.Schema<
  AnalysisItemResponseModelDefinition.Raw,
  ElevenLabs.AnalysisItemResponseModelDefinition
> = analysisItemResponseModelDefinitionResponse;

export declare namespace AnalysisItemResponseModelDefinition {
  export type Raw =
    | AnalysisItemResponseModelDefinition.Evaluation
    | AnalysisItemResponseModelDefinition.DataCollection;

  export interface Evaluation extends _UserEvaluationAnalysisItem.Raw {
    kind: 'evaluation';
  }
  export interface DataCollection extends _UserDataCollectionAnalysisItemOutput.Raw {
    kind: 'data_collection';
  }
}
