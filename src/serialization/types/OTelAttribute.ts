import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { oTelAttributeRequest, oTelAttributeResponse } from '../../api/types/OTelAttribute';
import type { OTelAttributeValueValue } from './OTelAttributeValueValue';

export const OTelAttribute: core.serialization.Schema<OTelAttribute.Raw, ElevenLabs.OTelAttribute> =
  oTelAttributeResponse;

export declare namespace OTelAttribute {
  export interface Raw {
    key: string;
    value: Record<string, OTelAttributeValueValue.Raw>;
  }
}
