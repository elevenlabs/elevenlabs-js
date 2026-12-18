import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  oTelAttributeValueValueRequest,
  oTelAttributeValueValueResponse,
} from '../../api/types/OTelAttributeValueValue';

export const OTelAttributeValueValue: core.serialization.Schema<
  OTelAttributeValueValue.Raw,
  ElevenLabs.OTelAttributeValueValue
> = oTelAttributeValueValueResponse;

export declare namespace OTelAttributeValueValue {
  export type Raw = string | boolean | number;
}
