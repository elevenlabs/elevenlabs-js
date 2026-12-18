import * as core from '../../core';
import {
  PhoneDestinationInput as _PhoneDestinationInput,
  phoneDestinationInput,
} from './PhoneDestinationInput';
import {
  PhoneDynamicVariableDestinationInput as _PhoneDynamicVariableDestinationInput,
  phoneDynamicVariableDestinationInput,
} from './PhoneDynamicVariableDestinationInput';

export type ExotelColdBlindTransferConfigInputTransferDestination =
  | ExotelColdBlindTransferConfigInputTransferDestination.Phone
  | ExotelColdBlindTransferConfigInputTransferDestination.PhoneDynamicVariable;

export namespace ExotelColdBlindTransferConfigInputTransferDestination {
  export interface Phone extends _PhoneDestinationInput {
    type: 'phone';
  }
  export interface PhoneDynamicVariable extends _PhoneDynamicVariableDestinationInput {
    type: 'phone_dynamic_variable';
  }
}

export const exotelColdBlindTransferConfigInputTransferDestination: core.serialization.Schema<
  any,
  ExotelColdBlindTransferConfigInputTransferDestination
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  phone: core.serialization.lazyObject(
    () => phoneDestinationInput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  phone_dynamic_variable: core.serialization.lazyObject(
    () =>
      phoneDynamicVariableDestinationInput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const exotelColdBlindTransferConfigInputTransferDestinationResponse =
  exotelColdBlindTransferConfigInputTransferDestination;
export const exotelColdBlindTransferConfigInputTransferDestinationRequest =
  exotelColdBlindTransferConfigInputTransferDestination;
