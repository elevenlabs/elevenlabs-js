import * as core from '../../core';

export const UserDataCollectionAnalysisItemInputSource = {
  User: 'user',
} as const;

export type UserDataCollectionAnalysisItemInputSource =
  (typeof UserDataCollectionAnalysisItemInputSource)[keyof typeof UserDataCollectionAnalysisItemInputSource];

export const userDataCollectionAnalysisItemInputSource: core.serialization.Schema<
  any,
  UserDataCollectionAnalysisItemInputSource
> = core.serialization.stringLiteral('user');
