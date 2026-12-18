import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  creatifyAurora2RequestRequest,
  creatifyAurora2RequestResponse,
} from '../../api/types/CreatifyAurora2Request';
import type { AudioReference } from './AudioReference';
import type { CreatifyAurora2RequestModelId } from './CreatifyAurora2RequestModelId';
import type { CreatifyAurora2RequestResolution } from './CreatifyAurora2RequestResolution';
import type { ImageReference } from './ImageReference';
import type { WebhookTarget } from './WebhookTarget';

export const CreatifyAurora2Request: core.serialization.Schema<
  CreatifyAurora2Request.Raw,
  ElevenLabs.CreatifyAurora2Request
> = creatifyAurora2RequestResponse as unknown as core.serialization.Schema<
  CreatifyAurora2Request.Raw,
  ElevenLabs.CreatifyAurora2Request
>;

export declare namespace CreatifyAurora2Request {
  export interface Raw {
    webhook?: WebhookTarget.Raw | null;
    model_id: CreatifyAurora2RequestModelId.Raw;
    image: ImageReference.Raw;
    audio: AudioReference.Raw;
    resolution?: CreatifyAurora2RequestResolution.Raw | null;
  }
}
