import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  resellerEmailBrandingRequest,
  resellerEmailBrandingResponse,
} from '../../api/types/ResellerEmailBranding';
import type { ResellerEmailBrandingLanguage } from './ResellerEmailBrandingLanguage';

export const ResellerEmailBranding: core.serialization.Schema<
  ResellerEmailBranding.Raw,
  ElevenLabs.ResellerEmailBranding
> = resellerEmailBrandingResponse;

export declare namespace ResellerEmailBranding {
  export interface Raw {
    brand_color?: string | null;
    button_text_color?: string | null;
    language?: ResellerEmailBrandingLanguage.Raw | null;
  }
}
