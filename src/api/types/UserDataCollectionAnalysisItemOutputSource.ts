import * as core from '../../core';

export const UserDataCollectionAnalysisItemOutputSource = {
  User: 'user',
} as const;

export type UserDataCollectionAnalysisItemOutputSource =
  (typeof UserDataCollectionAnalysisItemOutputSource)[keyof typeof UserDataCollectionAnalysisItemOutputSource];

export const userDataCollectionAnalysisItemOutputSource: core.serialization.Schema<
  any,
  UserDataCollectionAnalysisItemOutputSource
> = core.serialization.stringLiteral('user');
