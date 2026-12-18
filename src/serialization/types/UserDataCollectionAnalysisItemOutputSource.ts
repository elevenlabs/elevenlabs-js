import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { userDataCollectionAnalysisItemOutputSource } from '../../api/types/UserDataCollectionAnalysisItemOutputSource';

export const UserDataCollectionAnalysisItemOutputSource: core.serialization.Schema<
  UserDataCollectionAnalysisItemOutputSource.Raw,
  ElevenLabs.UserDataCollectionAnalysisItemOutputSource
> = userDataCollectionAnalysisItemOutputSource;

export declare namespace UserDataCollectionAnalysisItemOutputSource {
  export type Raw = 'user';
}
