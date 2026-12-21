import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { dubbingStatusMessageType } from '../../api/types/DubbingStatusMessageType';

export const DubbingStatusMessageType: core.serialization.Schema<
  DubbingStatusMessageType.Raw,
  ElevenLabs.DubbingStatusMessageType
> = dubbingStatusMessageType;

export declare namespace DubbingStatusMessageType {
  export type Raw = 'status';
}
