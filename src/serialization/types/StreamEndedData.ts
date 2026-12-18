import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { streamEndedDataRequest, streamEndedDataResponse } from '../../api/types/StreamEndedData';
import type { AgentOutputError } from './AgentOutputError';
import type { AgentOutputStatus } from './AgentOutputStatus';
import type { ClientToolCallRequiredAction } from './ClientToolCallRequiredAction';

export const StreamEndedData: core.serialization.Schema<
  StreamEndedData.Raw,
  ElevenLabs.StreamEndedData
> = streamEndedDataResponse;

export declare namespace StreamEndedData {
  export interface Raw {
    status: AgentOutputStatus.Raw;
    error?: AgentOutputError.Raw | null;
    required_actions?: ClientToolCallRequiredAction.Raw[] | null;
  }
}
