import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  postDialDigitsStaticRequest,
  postDialDigitsStaticResponse,
} from '../../api/types/PostDialDigitsStatic';

export const PostDialDigitsStatic: core.serialization.Schema<
  PostDialDigitsStatic.Raw,
  ElevenLabs.PostDialDigitsStatic
> = postDialDigitsStaticResponse;

export declare namespace PostDialDigitsStatic {
  export interface Raw {
    value: string;
  }
}
