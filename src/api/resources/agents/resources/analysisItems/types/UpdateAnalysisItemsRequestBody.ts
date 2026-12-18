import * as core from '../../../../../../core';
import {
  UserEvaluationAnalysisItem as _UserEvaluationAnalysisItem,
  userEvaluationAnalysisItem,
} from '../../../../../types/UserEvaluationAnalysisItem';
import {
  UserDataCollectionAnalysisItemInput as _UserDataCollectionAnalysisItemInput,
  userDataCollectionAnalysisItemInput,
} from '../../../../../types/UserDataCollectionAnalysisItemInput';

/**
 * Definition of the analysis item (evaluation or data collection).
 */
export type UpdateAnalysisItemsRequestBody =
  | UpdateAnalysisItemsRequestBody.Evaluation
  | UpdateAnalysisItemsRequestBody.DataCollection;

export namespace UpdateAnalysisItemsRequestBody {
  export interface Evaluation extends _UserEvaluationAnalysisItem {
    kind: 'evaluation';
  }
  export interface DataCollection extends _UserDataCollectionAnalysisItemInput {
    kind: 'data_collection';
  }
}

export const updateAnalysisItemsRequestBody: core.serialization.Schema<
  any,
  UpdateAnalysisItemsRequestBody
> = core.serialization.union(core.serialization.discriminant('kind', 'kind'), {
  evaluation: core.serialization.lazyObject(
    () => userEvaluationAnalysisItem as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  data_collection: core.serialization.lazyObject(
    () =>
      userDataCollectionAnalysisItemInput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const updateAnalysisItemsRequestBodyResponse = updateAnalysisItemsRequestBody;
export const updateAnalysisItemsRequestBodyRequest = updateAnalysisItemsRequestBody;
