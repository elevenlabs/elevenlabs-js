import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  sendUpstreamMessageRequest,
  sendUpstreamMessageResponse,
} from '../../../../api/resources/speechEngineUpstream/types/SendUpstreamMessage';
import type { AgentResponse as _AgentResponse } from '../../../types/AgentResponse';
import type { InitAck as _InitAck } from '../../../types/InitAck';
import type { Pong as _Pong } from '../../../types/Pong';

export const SendUpstreamMessage: core.serialization.Schema<
  SendUpstreamMessage.Raw,
  ElevenLabs.speechEngine.SendUpstreamMessage
> = sendUpstreamMessageResponse;

export declare namespace SendUpstreamMessage {
  export type Raw =
    | SendUpstreamMessage.InitAck
    | SendUpstreamMessage.AgentResponse
    | SendUpstreamMessage.Pong;

  export interface InitAck extends _InitAck.Raw {
    type: 'init_ack';
  }
  export interface AgentResponse extends _AgentResponse.Raw {
    type: 'agent_response';
  }
  export interface Pong extends _Pong.Raw {
    type: 'pong';
  }
}
