import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  astNumberNodeOutputValueRequest,
  astNumberNodeOutputValueResponse,
} from '../../api/types/AstNumberNodeOutputValue';

export const AstNumberNodeOutputValue: core.serialization.Schema<
  AstNumberNodeOutputValue.Raw,
  ElevenLabs.AstNumberNodeOutputValue
> = astNumberNodeOutputValueResponse;

export declare namespace AstNumberNodeOutputValue {
  export type Raw = number | number;
}
