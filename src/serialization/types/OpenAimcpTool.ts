import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { openAimcpToolRequest, openAimcpToolResponse } from '../../api/types/OpenAimcpTool';
import type { OpenAimcpToolRequireApproval } from './OpenAimcpToolRequireApproval';

export const OpenAimcpTool: core.serialization.Schema<OpenAimcpTool.Raw, ElevenLabs.OpenAimcpTool> =
  openAimcpToolResponse;

export declare namespace OpenAimcpTool {
  export interface Raw {
    server_label: string;
    server_url: string;
    authorization?: string | null;
    allowed_tools?: string[] | null;
    require_approval?: OpenAimcpToolRequireApproval.Raw | null;
  }
}
