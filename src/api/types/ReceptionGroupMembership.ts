import * as core from '../../core';
import { StrippedStr } from './StrippedStr';

/**
 * Membership of an item in a single user-defined group, with its display rank inside that group.
 */
export interface ReceptionGroupMembership {
  label: StrippedStr;
  /** 0-based display position within this group. Change it with the reorder endpoint; send back the value you read to keep the order, a membership sent without it goes to position 0. */
  rank?: number;
}
/**
 * zurg schema for the ReceptionGroupMembership model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionGroupMembership: core.serialization.Schema<any, ReceptionGroupMembership> =
  core.serialization.object({
    label: core.serialization.string(),
    rank: core.serialization.number().optional(),
  });
export const receptionGroupMembershipResponse = receptionGroupMembership;
export const receptionGroupMembershipRequest = receptionGroupMembership;
