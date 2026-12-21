import * as core from '../../core';
import {
  ScheduleGroupSessionParamsSmbToolType,
  scheduleGroupSessionParamsSmbToolType,
} from './ScheduleGroupSessionParamsSmbToolType';

/**
 * Schedule a single instance of a group service.

The session's duration is derived from the parent service so the assistant
only has to pin start time, the (optional) instructor / room, and the
location. Participants register separately via
``register_for_group_session``.
 */
export interface ScheduleGroupSessionParams {
  smbToolType?: ScheduleGroupSessionParamsSmbToolType;
}
/**
 * zurg schema for the ScheduleGroupSessionParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const scheduleGroupSessionParams: core.serialization.Schema<
  any,
  ScheduleGroupSessionParams
> = core.serialization.object({
  smbToolType: core.serialization.property(
    'smb_tool_type',
    core.serialization.lazy(() => scheduleGroupSessionParamsSmbToolType).optional(),
  ),
});
export const scheduleGroupSessionParamsResponse = scheduleGroupSessionParams;
export const scheduleGroupSessionParamsRequest = scheduleGroupSessionParams;
