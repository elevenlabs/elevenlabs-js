import * as core from '../../core';
import {
  GetAppointmentByConfirmationNumberParamsSmbToolType,
  getAppointmentByConfirmationNumberParamsSmbToolType,
} from './GetAppointmentByConfirmationNumberParamsSmbToolType';

/**
 * Look up an appointment by the booking confirmation number the caller quotes.

The confirmation number is the 8-character code shown on the booking
confirmation page after a ``#``. Callers may read it back with or
without the leading ``#`` and with varied spacing; the tool normalizes
the input and does a prefix match on the stored calendar item id.
 */
export interface GetAppointmentByConfirmationNumberParams {
  smbToolType?: GetAppointmentByConfirmationNumberParamsSmbToolType;
}
/**
 * zurg schema for the GetAppointmentByConfirmationNumberParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getAppointmentByConfirmationNumberParams: core.serialization.Schema<
  any,
  GetAppointmentByConfirmationNumberParams
> = core.serialization.object({
  smbToolType: core.serialization.property(
    'smb_tool_type',
    core.serialization.lazy(() => getAppointmentByConfirmationNumberParamsSmbToolType).optional(),
  ),
});
export const getAppointmentByConfirmationNumberParamsResponse =
  getAppointmentByConfirmationNumberParams;
export const getAppointmentByConfirmationNumberParamsRequest =
  getAppointmentByConfirmationNumberParams;
