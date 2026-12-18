import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { initRequest, initResponse } from '../../api/types/Init';
import type { InitType } from './InitType';

export const Init: core.serialization.Schema<Init.Raw, ElevenLabs.Init> =
  initResponse as unknown as core.serialization.Schema<Init.Raw, ElevenLabs.Init>;

export declare namespace Init {
  export interface Raw {
    type: InitType.Raw;
    conversation_id: string;
  }
}
