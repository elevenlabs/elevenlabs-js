import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { customLlmapiType } from '../../api/types/CustomLlmapiType';

export const CustomLlmapiType: core.serialization.Schema<
  CustomLlmapiType.Raw,
  ElevenLabs.CustomLlmapiType
> = customLlmapiType;

export declare namespace CustomLlmapiType {
  export type Raw = 'chat_completions' | 'responses' | 'websocket';
}
