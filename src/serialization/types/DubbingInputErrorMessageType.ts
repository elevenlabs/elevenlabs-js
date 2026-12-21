import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { dubbingInputErrorMessageType } from '../../api/types/DubbingInputErrorMessageType';

export const DubbingInputErrorMessageType: core.serialization.Schema<
  DubbingInputErrorMessageType.Raw,
  ElevenLabs.DubbingInputErrorMessageType
> = dubbingInputErrorMessageType;

export declare namespace DubbingInputErrorMessageType {
  export type Raw = 'input_error';
}
