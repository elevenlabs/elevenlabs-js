import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { multimodalMessageType } from '../../api/types/MultimodalMessageType';

export const MultimodalMessageType: core.serialization.Schema<
  MultimodalMessageType.Raw,
  ElevenLabs.MultimodalMessageType
> = multimodalMessageType;

export declare namespace MultimodalMessageType {
  export type Raw = 'multimodal_message';
}
