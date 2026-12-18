import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  bodyRegisterMediaV1ProductionsOrdersOrderIdMediaPostRequest,
  bodyRegisterMediaV1ProductionsOrdersOrderIdMediaPostResponse,
} from '../../../../../../../../api/resources/productions/resources/orders/resources/media/types/BodyRegisterMediaV1ProductionsOrdersOrderIdMediaPost';

export const BodyRegisterMediaV1ProductionsOrdersOrderIdMediaPost: core.serialization.Schema<
  BodyRegisterMediaV1ProductionsOrdersOrderIdMediaPost.Raw,
  ElevenLabs.productions.orders.media.BodyRegisterMediaV1ProductionsOrdersOrderIdMediaPost
> = bodyRegisterMediaV1ProductionsOrdersOrderIdMediaPostResponse;

export declare namespace BodyRegisterMediaV1ProductionsOrdersOrderIdMediaPost {
  export interface Raw {
    declared_language: string;
    media?: core.file.Uploadable | null;
    media_url?: string | null;
    media_url_filename?: string | null;
    media_url_content_type?: string | null;
  }
}
