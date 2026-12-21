import * as core from '../../core';
import {
  UserDataCollectionAnalysisItemInputSource,
  userDataCollectionAnalysisItemInputSource,
} from './UserDataCollectionAnalysisItemInputSource';
import { Llm, llm } from './Llm';
import { DataCollectionValueSchema, dataCollectionValueSchema } from './DataCollectionValueSchema';

export interface UserDataCollectionAnalysisItemInput {
  name: string;
  source?: UserDataCollectionAnalysisItemInputSource;
  /** LLM to use for this item. If unset, the attaching agent's analysis_llm default is used. */
  llm?: Llm;
  /** Schema property for literal JSON types. IMPORTANT: Only ONE of the following fields can be set: description (LLM provides value), dynamic_variable (value from variable), is_system_provided (system provides value), constant_value (fixed value), or is_omitted (parameter is omitted). These are mutually exclusive. */
  valueSchema: DataCollectionValueSchema;
}
/**
 * zurg schema for the UserDataCollectionAnalysisItemInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const userDataCollectionAnalysisItemInput: core.serialization.Schema<
  any,
  UserDataCollectionAnalysisItemInput
> = core.serialization.object({
  name: core.serialization.string(),
  source: core.serialization.lazy(() => userDataCollectionAnalysisItemInputSource).optional(),
  llm: core.serialization.lazy(() => llm).optional(),
  valueSchema: core.serialization.property(
    'value_schema',
    core.serialization.lazy(() => dataCollectionValueSchema),
  ),
});
export const userDataCollectionAnalysisItemInputResponse = userDataCollectionAnalysisItemInput;
export const userDataCollectionAnalysisItemInputRequest = userDataCollectionAnalysisItemInput;
