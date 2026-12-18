import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  submitWhatsAppMessageConfigRequest,
  submitWhatsAppMessageConfigResponse,
} from '../../api/types/SubmitWhatsAppMessageConfig';
import type { SubmitWhatsAppTemplateRef } from './SubmitWhatsAppTemplateRef';

export const SubmitWhatsAppMessageConfig: core.serialization.Schema<
  SubmitWhatsAppMessageConfig.Raw,
  ElevenLabs.SubmitWhatsAppMessageConfig
> = submitWhatsAppMessageConfigResponse;

export declare namespace SubmitWhatsAppMessageConfig {
  export interface Raw {
    template: SubmitWhatsAppTemplateRef.Raw;
  }
}
