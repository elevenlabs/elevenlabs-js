import * as core from '../../core';

export const ExpiresAfterAnchor = {
  CreatedAt: 'created_at',
} as const;

export type ExpiresAfterAnchor = (typeof ExpiresAfterAnchor)[keyof typeof ExpiresAfterAnchor];

export const expiresAfterAnchor: core.serialization.Schema<any, ExpiresAfterAnchor> =
  core.serialization.stringLiteral('created_at');
