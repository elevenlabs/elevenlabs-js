import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { whatsAppAccountType } from '../../api/types/WhatsAppAccountType';

export const WhatsAppAccountType: core.serialization.Schema<
  WhatsAppAccountType.Raw,
  ElevenLabs.WhatsAppAccountType
> = whatsAppAccountType;

export declare namespace WhatsAppAccountType {
  export type Raw = 'cloud_api' | 'coexistence';
}
