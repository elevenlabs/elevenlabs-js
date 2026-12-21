import * as core from '../../core';
import {
  UserDataCollectionAnalysisItemOutputSource,
  userDataCollectionAnalysisItemOutputSource,
} from './UserDataCollectionAnalysisItemOutputSource';
import { Llm, llm } from './Llm';
import { DataCollectionValueSchema, dataCollectionValueSchema } from './DataCollectionValueSchema';

export interface UserDataCollectionAnalysisItemOutput {
  name: string;
  source?: UserDataCollectionAnalysisItemOutputSource;
  /** LLM to use for this item. If unset, the attaching agent's analysis_llm default is used. */
  llm?: Llm;
  /** Schema property for literal JSON types. IMPORTANT: Only ONE of the following fields can be set: description (LLM provides value), dynamic_variable (value from variable), is_system_provided (system provides value), constant_value (fixed value), or is_omitted (parameter is omitted). These are mutually exclusive. */
  valueSchema: DataCollectionValueSchema;
}
/**
 * zurg schema for the UserDataCollectionAnalysisItemOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const userDataCollectionAnalysisItemOutput: core.serialization.Schema<
  any,
  UserDataCollectionAnalysisItemOutput
> = core.serialization.object({
  name: core.serialization.string(),
  source: core.serialization.lazy(() => userDataCollectionAnalysisItemOutputSource).optional(),
  llm: core.serialization.lazy(() => llm).optional(),
  valueSchema: core.serialization.property(
    'value_schema',
    core.serialization.lazy(() => dataCollectionValueSchema),
  ),
});
export const userDataCollectionAnalysisItemOutputResponse = userDataCollectionAnalysisItemOutput;
export const userDataCollectionAnalysisItemOutputRequest = userDataCollectionAnalysisItemOutput;
