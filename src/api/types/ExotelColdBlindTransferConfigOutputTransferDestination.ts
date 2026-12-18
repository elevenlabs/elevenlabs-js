import * as core from '../../core';
import {
  PhoneDestinationOutput as _PhoneDestinationOutput,
  phoneDestinationOutput,
} from './PhoneDestinationOutput';
import {
  PhoneDynamicVariableDestinationOutput as _PhoneDynamicVariableDestinationOutput,
  phoneDynamicVariableDestinationOutput,
} from './PhoneDynamicVariableDestinationOutput';

export type ExotelColdBlindTransferConfigOutputTransferDestination =
  | ExotelColdBlindTransferConfigOutputTransferDestination.Phone
  | ExotelColdBlindTransferConfigOutputTransferDestination.PhoneDynamicVariable;

export namespace ExotelColdBlindTransferConfigOutputTransferDestination {
  export interface Phone extends _PhoneDestinationOutput {
    type: 'phone';
  }
  export interface PhoneDynamicVariable extends _PhoneDynamicVariableDestinationOutput {
    type: 'phone_dynamic_variable';
  }
}

export const exotelColdBlindTransferConfigOutputTransferDestination: core.serialization.Schema<
  any,
  ExotelColdBlindTransferConfigOutputTransferDestination
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  phone: core.serialization.lazyObject(
    () => phoneDestinationOutput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  phone_dynamic_variable: core.serialization.lazyObject(
    () =>
      phoneDynamicVariableDestinationOutput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const exotelColdBlindTransferConfigOutputTransferDestinationResponse =
  exotelColdBlindTransferConfigOutputTransferDestination;
export const exotelColdBlindTransferConfigOutputTransferDestinationRequest =
  exotelColdBlindTransferConfigOutputTransferDestination;
