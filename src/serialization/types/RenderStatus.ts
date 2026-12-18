import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { renderStatus } from '../../api/types/RenderStatus';

export const RenderStatus: core.serialization.Schema<RenderStatus.Raw, ElevenLabs.RenderStatus> =
  renderStatus;

export declare namespace RenderStatus {
  export type Raw = 'complete' | 'processing' | 'failed';
}
