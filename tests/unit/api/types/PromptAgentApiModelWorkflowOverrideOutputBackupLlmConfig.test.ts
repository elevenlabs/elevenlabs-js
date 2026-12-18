import { describe, it, expect } from '@jest/globals';
import {
  promptAgentApiModelWorkflowOverrideOutputBackupLlmConfig,
  promptAgentApiModelWorkflowOverrideOutputBackupLlmConfigRequest,
  promptAgentApiModelWorkflowOverrideOutputBackupLlmConfigResponse,
} from '../../../../src/api/types/PromptAgentApiModelWorkflowOverrideOutputBackupLlmConfig';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('PromptAgentApiModelWorkflowOverrideOutputBackupLlmConfig', () => {
  it('accepts branch: BackupLlmDefault', () => {
    const value = { preference: 'default' } as never;
    expect(() =>
      promptAgentApiModelWorkflowOverrideOutputBackupLlmConfigResponse.parseOrThrow(
        promptAgentApiModelWorkflowOverrideOutputBackupLlmConfigRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: BackupLlmDisabled', () => {
    const value = { preference: 'disabled' } as never;
    expect(() =>
      promptAgentApiModelWorkflowOverrideOutputBackupLlmConfigResponse.parseOrThrow(
        promptAgentApiModelWorkflowOverrideOutputBackupLlmConfigRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: BackupLlmOverride', () => {
    const value = { preference: 'override', order: ['gpt-4o-mini'] } as never;
    expect(() =>
      promptAgentApiModelWorkflowOverrideOutputBackupLlmConfigResponse.parseOrThrow(
        promptAgentApiModelWorkflowOverrideOutputBackupLlmConfigRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
