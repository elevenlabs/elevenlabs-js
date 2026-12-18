import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { toolType } from '../../api/types/ToolType';

export const ToolType: core.serialization.Schema<ToolType.Raw, ElevenLabs.ToolType> = toolType;

export declare namespace ToolType {
  export type Raw =
    | 'system'
    | 'webhook'
    | 'client'
    | 'mcp'
    | 'workflow'
    | 'api_integration_webhook'
    | 'smb';
}
