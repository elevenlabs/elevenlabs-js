import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  submitWhatsAppTemplateRefRequest,
  submitWhatsAppTemplateRefResponse,
} from '../../api/types/SubmitWhatsAppTemplateRef';

export const SubmitWhatsAppTemplateRef: core.serialization.Schema<
  SubmitWhatsAppTemplateRef.Raw,
  ElevenLabs.SubmitWhatsAppTemplateRef
> = submitWhatsAppTemplateRefResponse;

export declare namespace SubmitWhatsAppTemplateRef {
  export interface Raw {
    name: string;
    language: string;
  }
}
