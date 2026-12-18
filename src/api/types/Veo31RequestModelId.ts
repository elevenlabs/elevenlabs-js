import * as core from '../../core';

export const Veo31RequestModelId = {
  Veo31Generate001: 'veo-3.1-generate-001',
} as const;

export type Veo31RequestModelId = (typeof Veo31RequestModelId)[keyof typeof Veo31RequestModelId];

export const veo31RequestModelId: core.serialization.Schema<any, Veo31RequestModelId> =
  core.serialization.stringLiteral('veo-3.1-generate-001');
