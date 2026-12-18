import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { responseFilterContentType } from '../../api/types/ResponseFilterContentType';

export const ResponseFilterContentType: core.serialization.Schema<
  ResponseFilterContentType.Raw,
  ElevenLabs.ResponseFilterContentType
> = responseFilterContentType;

export declare namespace ResponseFilterContentType {
  export type Raw = 'application/json';
}
