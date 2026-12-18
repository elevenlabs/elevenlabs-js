import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { oTelScopeRequest, oTelScopeResponse } from '../../api/types/OTelScope';

export const OTelScope: core.serialization.Schema<OTelScope.Raw, ElevenLabs.OTelScope> =
  oTelScopeResponse;

export declare namespace OTelScope {
  export interface Raw {
    name: string;
    version: string;
  }
}
