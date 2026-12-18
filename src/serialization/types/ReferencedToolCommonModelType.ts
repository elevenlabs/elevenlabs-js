import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { referencedToolCommonModelType } from '../../api/types/ReferencedToolCommonModelType';

export const ReferencedToolCommonModelType: core.serialization.Schema<
  ReferencedToolCommonModelType.Raw,
  ElevenLabs.ReferencedToolCommonModelType
> = referencedToolCommonModelType;

export declare namespace ReferencedToolCommonModelType {
  export type Raw =
    | 'system'
    | 'webhook'
    | 'client'
    | 'workflow'
    | 'api_integration_webhook'
    | 'mcp'
    | 'code';
}
