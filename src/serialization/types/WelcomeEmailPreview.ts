import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  welcomeEmailPreviewRequest,
  welcomeEmailPreviewResponse,
} from '../../api/types/WelcomeEmailPreview';

export const WelcomeEmailPreview: core.serialization.Schema<
  WelcomeEmailPreview.Raw,
  ElevenLabs.WelcomeEmailPreview
> = welcomeEmailPreviewResponse;

export declare namespace WelcomeEmailPreview {
  export interface Raw {
    brand_values: Record<string, string>;
    from_line: string;
    product_name: string;
    logo_url: string | null;
    brand_color: string;
    button_text_color: string;
  }
}
