import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { dubbingInvalidRequestErrorMessageType } from '../../api/types/DubbingInvalidRequestErrorMessageType';

export const DubbingInvalidRequestErrorMessageType: core.serialization.Schema<
  DubbingInvalidRequestErrorMessageType.Raw,
  ElevenLabs.DubbingInvalidRequestErrorMessageType
> = dubbingInvalidRequestErrorMessageType;

export declare namespace DubbingInvalidRequestErrorMessageType {
  export type Raw = 'invalid_request';
}
