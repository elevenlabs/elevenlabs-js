import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { userDataCollectionAnalysisItemInputSource } from '../../api/types/UserDataCollectionAnalysisItemInputSource';

export const UserDataCollectionAnalysisItemInputSource: core.serialization.Schema<
  UserDataCollectionAnalysisItemInputSource.Raw,
  ElevenLabs.UserDataCollectionAnalysisItemInputSource
> = userDataCollectionAnalysisItemInputSource;

export declare namespace UserDataCollectionAnalysisItemInputSource {
  export type Raw = 'user';
}
