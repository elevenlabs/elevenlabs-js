import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  astNumberNodeInputValueRequest,
  astNumberNodeInputValueResponse,
} from '../../api/types/AstNumberNodeInputValue';

export const AstNumberNodeInputValue: core.serialization.Schema<
  AstNumberNodeInputValue.Raw,
  ElevenLabs.AstNumberNodeInputValue
> = astNumberNodeInputValueResponse;

export declare namespace AstNumberNodeInputValue {
  export type Raw = number | number;
}
