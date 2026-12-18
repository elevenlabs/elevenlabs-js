import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  analysisItemVersionResponseModelDefinitionRequest,
  analysisItemVersionResponseModelDefinitionResponse,
} from '../../api/types/AnalysisItemVersionResponseModelDefinition';
import type { UserDataCollectionAnalysisItemOutput as _UserDataCollectionAnalysisItemOutput } from './UserDataCollectionAnalysisItemOutput';
import type { UserEvaluationAnalysisItem as _UserEvaluationAnalysisItem } from './UserEvaluationAnalysisItem';

export const AnalysisItemVersionResponseModelDefinition: core.serialization.Schema<
  AnalysisItemVersionResponseModelDefinition.Raw,
  ElevenLabs.AnalysisItemVersionResponseModelDefinition
> = analysisItemVersionResponseModelDefinitionResponse;

export declare namespace AnalysisItemVersionResponseModelDefinition {
  export type Raw =
    | AnalysisItemVersionResponseModelDefinition.Evaluation
    | AnalysisItemVersionResponseModelDefinition.DataCollection;

  export interface Evaluation extends _UserEvaluationAnalysisItem.Raw {
    kind: 'evaluation';
  }
  export interface DataCollection extends _UserDataCollectionAnalysisItemOutput.Raw {
    kind: 'data_collection';
  }
}
