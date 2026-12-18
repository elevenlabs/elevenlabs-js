import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  userDataCollectionAnalysisItemInputRequest,
  userDataCollectionAnalysisItemInputResponse,
} from '../../api/types/UserDataCollectionAnalysisItemInput';
import type { DataCollectionValueSchema } from './DataCollectionValueSchema';
import type { Llm } from './Llm';
import type { UserDataCollectionAnalysisItemInputSource } from './UserDataCollectionAnalysisItemInputSource';

export const UserDataCollectionAnalysisItemInput: core.serialization.Schema<
  UserDataCollectionAnalysisItemInput.Raw,
  ElevenLabs.UserDataCollectionAnalysisItemInput
> = userDataCollectionAnalysisItemInputResponse;

export declare namespace UserDataCollectionAnalysisItemInput {
  export interface Raw {
    name: string;
    source?: UserDataCollectionAnalysisItemInputSource.Raw | null;
    llm?: Llm.Raw | null;
    value_schema: DataCollectionValueSchema.Raw;
  }
}
