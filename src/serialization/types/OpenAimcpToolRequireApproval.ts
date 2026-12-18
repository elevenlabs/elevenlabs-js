import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { openAimcpToolRequireApproval } from '../../api/types/OpenAimcpToolRequireApproval';

export const OpenAimcpToolRequireApproval: core.serialization.Schema<
  OpenAimcpToolRequireApproval.Raw,
  ElevenLabs.OpenAimcpToolRequireApproval
> = openAimcpToolRequireApproval;

export declare namespace OpenAimcpToolRequireApproval {
  export type Raw = 'never' | 'always';
}
