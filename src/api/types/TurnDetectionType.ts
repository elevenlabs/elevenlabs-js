import * as core from '../../core';

export const TurnDetectionType = {
  SemanticVad: 'semantic_vad',
  ServerVad: 'server_vad',
} as const;

export type TurnDetectionType = (typeof TurnDetectionType)[keyof typeof TurnDetectionType];

export const turnDetectionType: core.serialization.Schema<any, TurnDetectionType> =
  core.serialization.enum_(['semantic_vad', 'server_vad']);
