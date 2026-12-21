import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  keepContextAliveRequest,
  keepContextAliveResponse,
} from '../../api/types/KeepContextAlive';
import type { KeepContextAliveText } from './KeepContextAliveText';

export const KeepContextAlive: core.serialization.Schema<
  KeepContextAlive.Raw,
  ElevenLabs.KeepContextAlive
> = keepContextAliveResponse;

export declare namespace KeepContextAlive {
  export interface Raw {
    text: KeepContextAliveText.Raw;
    context_id: string;
  }
}
