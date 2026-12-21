import * as core from '../../core';
import {
  UserEvaluationAnalysisItem as _UserEvaluationAnalysisItem,
  userEvaluationAnalysisItem,
} from './UserEvaluationAnalysisItem';
import {
  UserDataCollectionAnalysisItemOutput as _UserDataCollectionAnalysisItemOutput,
  userDataCollectionAnalysisItemOutput,
} from './UserDataCollectionAnalysisItemOutput';

export type AnalysisItemResponseModelDefinition =
  | AnalysisItemResponseModelDefinition.Evaluation
  | AnalysisItemResponseModelDefinition.DataCollection;

export namespace AnalysisItemResponseModelDefinition {
  export interface Evaluation extends _UserEvaluationAnalysisItem {
    kind: 'evaluation';
  }
  export interface DataCollection extends _UserDataCollectionAnalysisItemOutput {
    kind: 'data_collection';
  }
}

export const analysisItemResponseModelDefinition: core.serialization.Schema<
  any,
  AnalysisItemResponseModelDefinition
> = core.serialization.union(core.serialization.discriminant('kind', 'kind'), {
  evaluation: core.serialization.lazyObject(
    () => userEvaluationAnalysisItem as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  data_collection: core.serialization.lazyObject(
    () =>
      userDataCollectionAnalysisItemOutput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const analysisItemResponseModelDefinitionResponse = analysisItemResponseModelDefinition;
export const analysisItemResponseModelDefinitionRequest = analysisItemResponseModelDefinition;
