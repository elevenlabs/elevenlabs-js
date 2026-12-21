import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  updateAnalysisItemsRequestBodyRequest,
  updateAnalysisItemsRequestBodyResponse,
} from '../../../../../../api/resources/agents/resources/analysisItems/types/UpdateAnalysisItemsRequestBody';
import type { UserDataCollectionAnalysisItemInput as _UserDataCollectionAnalysisItemInput } from '../../../../../types/UserDataCollectionAnalysisItemInput';
import type { UserEvaluationAnalysisItem as _UserEvaluationAnalysisItem } from '../../../../../types/UserEvaluationAnalysisItem';

export const UpdateAnalysisItemsRequestBody: core.serialization.Schema<
  UpdateAnalysisItemsRequestBody.Raw,
  ElevenLabs.agents.analysisItems.UpdateAnalysisItemsRequestBody
> = updateAnalysisItemsRequestBodyResponse;

export declare namespace UpdateAnalysisItemsRequestBody {
  export type Raw =
    | UpdateAnalysisItemsRequestBody.Evaluation
    | UpdateAnalysisItemsRequestBody.DataCollection;

  export interface Evaluation extends _UserEvaluationAnalysisItem.Raw {
    kind: 'evaluation';
  }
  export interface DataCollection extends _UserDataCollectionAnalysisItemInput.Raw {
    kind: 'data_collection';
  }
}
