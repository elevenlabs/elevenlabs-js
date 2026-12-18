import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { sendCustomEmailParamsSmbToolType } from '../../api/types/SendCustomEmailParamsSmbToolType';

export const SendCustomEmailParamsSmbToolType: core.serialization.Schema<
  SendCustomEmailParamsSmbToolType.Raw,
  ElevenLabs.SendCustomEmailParamsSmbToolType
> = sendCustomEmailParamsSmbToolType;

export declare namespace SendCustomEmailParamsSmbToolType {
  export type Raw = 'send_custom_email';
}
