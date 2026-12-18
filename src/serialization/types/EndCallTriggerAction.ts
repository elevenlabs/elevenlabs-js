import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  endCallTriggerActionRequest,
  endCallTriggerActionResponse,
} from '../../api/types/EndCallTriggerAction';

export const EndCallTriggerAction: core.serialization.Schema<
  EndCallTriggerAction.Raw,
  ElevenLabs.EndCallTriggerAction
> = endCallTriggerActionResponse;

export declare namespace EndCallTriggerAction {
  export interface Raw {}
}
