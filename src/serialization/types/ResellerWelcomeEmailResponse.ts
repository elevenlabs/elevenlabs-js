import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  resellerWelcomeEmailResponseRequest,
  resellerWelcomeEmailResponseResponse,
} from '../../api/types/ResellerWelcomeEmailResponse';
import type { ResellerWelcomeCopy } from './ResellerWelcomeCopy';
import type { ResellerWelcomeEmailResponseLanguage } from './ResellerWelcomeEmailResponseLanguage';
import type { WelcomeEmailPreview } from './WelcomeEmailPreview';

export const ResellerWelcomeEmailResponse: core.serialization.Schema<
  ResellerWelcomeEmailResponse.Raw,
  ElevenLabs.ResellerWelcomeEmailResponse
> = resellerWelcomeEmailResponseResponse;

export declare namespace ResellerWelcomeEmailResponse {
  export interface Raw {
    copy: ResellerWelcomeCopy.Raw;
    is_default: boolean;
    language: ResellerWelcomeEmailResponseLanguage.Raw;
    allowed_placeholders: string[];
    preview: WelcomeEmailPreview.Raw;
  }
}
