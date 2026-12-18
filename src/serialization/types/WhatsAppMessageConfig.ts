import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  whatsAppMessageConfigRequest,
  whatsAppMessageConfigResponse,
} from '../../api/types/WhatsAppMessageConfig';
import type { WhatsAppTemplate } from './WhatsAppTemplate';

export const WhatsAppMessageConfig: core.serialization.Schema<
  WhatsAppMessageConfig.Raw,
  ElevenLabs.WhatsAppMessageConfig
> = whatsAppMessageConfigResponse;

export declare namespace WhatsAppMessageConfig {
  export interface Raw {
    template: WhatsAppTemplate.Raw;
  }
}
