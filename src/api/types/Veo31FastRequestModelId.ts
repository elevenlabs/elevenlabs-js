import * as core from '../../core';

export const Veo31FastRequestModelId = {
  Veo31FastGenerate001: 'veo-3.1-fast-generate-001',
} as const;

export type Veo31FastRequestModelId =
  (typeof Veo31FastRequestModelId)[keyof typeof Veo31FastRequestModelId];

export const veo31FastRequestModelId: core.serialization.Schema<any, Veo31FastRequestModelId> =
  core.serialization.stringLiteral('veo-3.1-fast-generate-001');
