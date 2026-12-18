import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { dubbingAuthErrorMessageType } from '../../api/types/DubbingAuthErrorMessageType';

export const DubbingAuthErrorMessageType: core.serialization.Schema<
  DubbingAuthErrorMessageType.Raw,
  ElevenLabs.DubbingAuthErrorMessageType
> = dubbingAuthErrorMessageType;

export declare namespace DubbingAuthErrorMessageType {
  export type Raw = 'auth_error';
}
