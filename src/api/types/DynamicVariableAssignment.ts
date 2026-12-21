import * as core from '../../core';
import {
  DynamicVariableAssignmentSource,
  dynamicVariableAssignmentSource,
} from './DynamicVariableAssignmentSource';

/**
 * Configuration for extracting values from tool responses and assigning them to dynamic variables.
 */
export interface DynamicVariableAssignment {
  /** The source to extract the value from. Currently only 'response' is supported. */
  source?: DynamicVariableAssignmentSource;
  /** The name of the dynamic variable to assign the extracted value to */
  dynamicVariable: string;
  /** Dot notation path to extract the value from the source (e.g., 'user.name' or 'data.0.id') */
  valuePath: string;
  /** If true, this assignment's value will be removed from the tool response before sending to the LLM and transcript, but still processed for variable assignment. */
  sanitize?: boolean;
  /** If true, non-scalar values (lists, objects) extracted from the tool response are stored as their native type instead of being stringified to JSON. Enable this to use extracted arrays directly as list dynamic variables. */
  preserveNativeType?: boolean;
}
/**
 * zurg schema for the DynamicVariableAssignment model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dynamicVariableAssignment: core.serialization.Schema<any, DynamicVariableAssignment> =
  core.serialization.object({
    source: core.serialization.lazy(() => dynamicVariableAssignmentSource).optional(),
    dynamicVariable: core.serialization.property('dynamic_variable', core.serialization.string()),
    valuePath: core.serialization.property('value_path', core.serialization.string()),
    sanitize: core.serialization.boolean().optional(),
    preserveNativeType: core.serialization.property(
      'preserve_native_type',
      core.serialization.boolean().optional(),
    ),
  });
export const dynamicVariableAssignmentResponse = dynamicVariableAssignment;
export const dynamicVariableAssignmentRequest = dynamicVariableAssignment;
