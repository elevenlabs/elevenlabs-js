import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { closeType } from '../../api/types/CloseType';

export const CloseType: core.serialization.Schema<CloseType.Raw, ElevenLabs.CloseType> = closeType;

export declare namespace CloseType {
  export type Raw = 'close';
}
