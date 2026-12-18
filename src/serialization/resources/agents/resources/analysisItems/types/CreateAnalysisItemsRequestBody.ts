import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  createAnalysisItemsRequestBodyRequest,
  createAnalysisItemsRequestBodyResponse,
} from '../../../../../../api/resources/agents/resources/analysisItems/types/CreateAnalysisItemsRequestBody';
import type { UserDataCollectionAnalysisItemInput as _UserDataCollectionAnalysisItemInput } from '../../../../../types/UserDataCollectionAnalysisItemInput';
import type { UserEvaluationAnalysisItem as _UserEvaluationAnalysisItem } from '../../../../../types/UserEvaluationAnalysisItem';

export const CreateAnalysisItemsRequestBody: core.serialization.Schema<
  CreateAnalysisItemsRequestBody.Raw,
  ElevenLabs.agents.analysisItems.CreateAnalysisItemsRequestBody
> = createAnalysisItemsRequestBodyResponse;

export declare namespace CreateAnalysisItemsRequestBody {
  export type Raw =
    | CreateAnalysisItemsRequestBody.Evaluation
    | CreateAnalysisItemsRequestBody.DataCollection;

  export interface Evaluation extends _UserEvaluationAnalysisItem.Raw {
    kind: 'evaluation';
  }
  export interface DataCollection extends _UserDataCollectionAnalysisItemInput.Raw {
    kind: 'data_collection';
  }
}
