import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  resellerEmailBrandingUpdateRequest,
  resellerEmailBrandingUpdateResponse,
} from '../../../../../../api/resources/reception/resources/emailBranding/types/ResellerEmailBrandingUpdate';
import type { ResellerEmailBrandingUpdateLanguage } from './ResellerEmailBrandingUpdateLanguage';

export const ResellerEmailBrandingUpdate: core.serialization.Schema<
  ResellerEmailBrandingUpdate.Raw,
  ElevenLabs.reception.emailBranding.ResellerEmailBrandingUpdate
> = resellerEmailBrandingUpdateResponse;

export declare namespace ResellerEmailBrandingUpdate {
  export interface Raw {
    brand_color?: string | null;
    button_text_color?: string | null;
    language?: ResellerEmailBrandingUpdateLanguage.Raw | null;
  }
}
