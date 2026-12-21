import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { oTelResourceRequest, oTelResourceResponse } from '../../api/types/OTelResource';
import type { OTelAttribute } from './OTelAttribute';

export const OTelResource: core.serialization.Schema<OTelResource.Raw, ElevenLabs.OTelResource> =
  oTelResourceResponse;

export declare namespace OTelResource {
  export interface Raw {
    attributes: OTelAttribute.Raw[];
  }
}
