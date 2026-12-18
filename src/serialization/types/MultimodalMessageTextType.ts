import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { multimodalMessageTextType } from '../../api/types/MultimodalMessageTextType';

export const MultimodalMessageTextType: core.serialization.Schema<
  MultimodalMessageTextType.Raw,
  ElevenLabs.MultimodalMessageTextType
> = multimodalMessageTextType;

export declare namespace MultimodalMessageTextType {
  export type Raw = 'user_message';
}
