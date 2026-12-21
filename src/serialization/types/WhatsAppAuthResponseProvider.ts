import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { whatsAppAuthResponseProvider } from '../../api/types/WhatsAppAuthResponseProvider';

export const WhatsAppAuthResponseProvider: core.serialization.Schema<
  WhatsAppAuthResponseProvider.Raw,
  ElevenLabs.WhatsAppAuthResponseProvider
> = whatsAppAuthResponseProvider;

export declare namespace WhatsAppAuthResponseProvider {
  export type Raw = 'whatsapp';
}
