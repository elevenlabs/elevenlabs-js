import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  userDataCollectionAnalysisItemOutputRequest,
  userDataCollectionAnalysisItemOutputResponse,
} from '../../api/types/UserDataCollectionAnalysisItemOutput';
import type { DataCollectionValueSchema } from './DataCollectionValueSchema';
import type { Llm } from './Llm';
import type { UserDataCollectionAnalysisItemOutputSource } from './UserDataCollectionAnalysisItemOutputSource';

export const UserDataCollectionAnalysisItemOutput: core.serialization.Schema<
  UserDataCollectionAnalysisItemOutput.Raw,
  ElevenLabs.UserDataCollectionAnalysisItemOutput
> = userDataCollectionAnalysisItemOutputResponse;

export declare namespace UserDataCollectionAnalysisItemOutput {
  export interface Raw {
    name: string;
    source?: UserDataCollectionAnalysisItemOutputSource.Raw | null;
    llm?: Llm.Raw | null;
    value_schema: DataCollectionValueSchema.Raw;
  }
}
