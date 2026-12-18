import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { closeContextRequest, closeContextResponse } from '../../api/types/CloseContext';

export const CloseContext: core.serialization.Schema<CloseContext.Raw, ElevenLabs.CloseContext> =
  closeContextResponse;

export declare namespace CloseContext {
  export interface Raw {
    context_id: string;
    close_context: boolean;
  }
}
