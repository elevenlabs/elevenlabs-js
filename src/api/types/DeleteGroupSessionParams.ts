import * as core from '../../core';
import {
  DeleteGroupSessionParamsSmbToolType,
  deleteGroupSessionParamsSmbToolType,
} from './DeleteGroupSessionParamsSmbToolType';

/**
 * Permanently remove a previously-cancelled group session.

Group analogue of ``delete_calendar_event``: cancel
(``cancel_group_session_for_all``) is the soft, history-preserving step;
this tool is the irreversible follow-up that drops the row from Mongo
and the staff Google Calendar entirely. The backend rejects the call
(422) if the session hasn't been cancelled yet, so the only safe path
is cancel-then-delete.
 */
export interface DeleteGroupSessionParams {
  smbToolType?: DeleteGroupSessionParamsSmbToolType;
}
/**
 * zurg schema for the DeleteGroupSessionParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const deleteGroupSessionParams: core.serialization.Schema<any, DeleteGroupSessionParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => deleteGroupSessionParamsSmbToolType).optional(),
    ),
  });
export const deleteGroupSessionParamsResponse = deleteGroupSessionParams;
export const deleteGroupSessionParamsRequest = deleteGroupSessionParams;
