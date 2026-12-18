import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { updateAnalysisItemAttachmentsResponseModelResultsItem } from '../../api/types/UpdateAnalysisItemAttachmentsResponseModelResultsItem';
import type { UpdateAnalysisItemAttachmentsResponseModelResultsItem } from './UpdateAnalysisItemAttachmentsResponseModelResultsItem';

export const UpdateAnalysisItemAttachmentsResponseModelResults: core.serialization.Schema<
  UpdateAnalysisItemAttachmentsResponseModelResults.Raw,
  ElevenLabs.UpdateAnalysisItemAttachmentsResponseModelResults
> = core.serialization.list(
  core.serialization.lazy(() => updateAnalysisItemAttachmentsResponseModelResultsItem),
);

export declare namespace UpdateAnalysisItemAttachmentsResponseModelResults {
  export type Raw = UpdateAnalysisItemAttachmentsResponseModelResultsItem.Raw[];
}
