import * as core from '../../core';

export const LoadingState = {
  Loading: 'loading',
} as const;

export type LoadingState = (typeof LoadingState)[keyof typeof LoadingState];

export const loadingState: core.serialization.Schema<any, LoadingState> =
  core.serialization.stringLiteral('loading');
