import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  retryTriggerActionRequest,
  retryTriggerActionResponse,
} from '../../api/types/RetryTriggerAction';

export const RetryTriggerAction: core.serialization.Schema<
  RetryTriggerAction.Raw,
  ElevenLabs.RetryTriggerAction
> = retryTriggerActionResponse;

export declare namespace RetryTriggerAction {
  export interface Raw {
    feedback?: string | null;
  }
}
