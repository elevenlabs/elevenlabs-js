import * as core from '../../core';

export const MultimodalMessageType = {
  MultimodalMessage: 'multimodal_message',
} as const;

export type MultimodalMessageType =
  (typeof MultimodalMessageType)[keyof typeof MultimodalMessageType];

export const multimodalMessageType: core.serialization.Schema<any, MultimodalMessageType> =
  core.serialization.stringLiteral('multimodal_message');
