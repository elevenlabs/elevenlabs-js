import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { translateStatusRequest, translateStatusResponse } from '../../api/types/TranslateStatus';
import type { TranslateStatusMessageType } from './TranslateStatusMessageType';

export const TranslateStatus: core.serialization.Schema<
  TranslateStatus.Raw,
  ElevenLabs.TranslateStatus
> = translateStatusResponse as unknown as core.serialization.Schema<
  TranslateStatus.Raw,
  ElevenLabs.TranslateStatus
>;

export declare namespace TranslateStatus {
  export interface Raw {
    message_type: TranslateStatusMessageType.Raw;
    status: string;
  }
}
