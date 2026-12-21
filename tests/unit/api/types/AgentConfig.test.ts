import { describe, it, expect } from '@jest/globals';
import {
  agentConfig,
  agentConfigRequest,
  agentConfigResponse,
} from '../../../../src/api/types/AgentConfig';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AgentConfig', () => {
  it('round-trips fully populated', () => {
    const value = {
      firstMessage: 'test-value',
      language: 'test-value',
      hinglishMode: true,
      dynamicVariables: {},
      disableFirstMessageInterruptions: true,
      maxConversationDurationMessage: 'test-value',
      textBehaviorOverrides: {
        key: { verbosity: 'auto', outputFormat: 'mp3_22050_32', interactionBudget: 'realtime' },
      },
      subagentConfig: {
        agents: [
          {
            timeoutSecs: 10,
            agentId: 'test-value',
            branchId: 'test-value',
            description: 'test-value',
          },
        ],
        selfSubagent: { timeoutSecs: 10, description: 'test-value' },
        preToolSpeech: 'force',
      },
      prompt: {
        prompt: 'test-value',
        llm: 'gpt-4o-mini',
        reasoningEffort: 'none',
        serviceTier: 'standard',
        thinkingBudget: 1,
        enableReasoningSummary: true,
        temperature: 1,
        maxTokens: 1,
        toolIds: ['test-value'],
        toolIdsStrict: true,
        builtInTools: {},
        enableParallelToolCalls: true,
        mcpServerIds: ['test-value'],
        nativeMcpServerIds: ['test-value'],
        knowledgeBase: [{ type: 'file', name: 'test-value', id: 'test-value' }],
        customLlm: { url: 'test-value', modelId: 'test-value', apiVersion: 'test-value' },
        ignoreDefaultPersonality: true,
        rag: {
          enabled: true,
          maxVectorDistance: 1,
          maxDocumentsLength: 1,
          maxRetrievedRagChunksCount: 20,
          numCandidates: 10000,
          queryRewritePromptOverride: 'test-value',
          includeSourceUrls: true,
        },
        timezone: 'test-value',
        backupLlmConfig: { preference: 'default' },
        cascadeTimeoutSeconds: 2,
        tools: [
          {
            name: 'test-value',
            description: 'test-value',
            responseTimeoutSecs: 5,
            disableInterruptions: true,
            forcePreToolSpeech: true,
            apiSchema: { url: 'test-value', authResolvedParams: ['test-value'] },
            followRedirects: true,
            followRedirectsAllowedDomains: ['test-value'],
            type: 'webhook',
          },
        ],
      },
    } as never;
    const wire = agentConfigRequest.jsonOrThrow(value);
    const roundTripped = agentConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit firstMessage', () => {
    const value = {
      language: 'test-value',
      hinglishMode: true,
      dynamicVariables: {},
      disableFirstMessageInterruptions: true,
      maxConversationDurationMessage: 'test-value',
      textBehaviorOverrides: {
        key: { verbosity: 'auto', outputFormat: 'mp3_22050_32', interactionBudget: 'realtime' },
      },
      subagentConfig: {
        agents: [
          {
            timeoutSecs: 10,
            agentId: 'test-value',
            branchId: 'test-value',
            description: 'test-value',
          },
        ],
        selfSubagent: { timeoutSecs: 10, description: 'test-value' },
        preToolSpeech: 'force',
      },
      prompt: {
        prompt: 'test-value',
        llm: 'gpt-4o-mini',
        reasoningEffort: 'none',
        serviceTier: 'standard',
        thinkingBudget: 1,
        enableReasoningSummary: true,
        temperature: 1,
        maxTokens: 1,
        toolIds: ['test-value'],
        toolIdsStrict: true,
        builtInTools: {},
        enableParallelToolCalls: true,
        mcpServerIds: ['test-value'],
        nativeMcpServerIds: ['test-value'],
        knowledgeBase: [{ type: 'file', name: 'test-value', id: 'test-value' }],
        customLlm: { url: 'test-value', modelId: 'test-value', apiVersion: 'test-value' },
        ignoreDefaultPersonality: true,
        rag: {
          enabled: true,
          maxVectorDistance: 1,
          maxDocumentsLength: 1,
          maxRetrievedRagChunksCount: 20,
          numCandidates: 10000,
          queryRewritePromptOverride: 'test-value',
          includeSourceUrls: true,
        },
        timezone: 'test-value',
        backupLlmConfig: { preference: 'default' },
        cascadeTimeoutSeconds: 2,
        tools: [
          {
            name: 'test-value',
            description: 'test-value',
            responseTimeoutSecs: 5,
            disableInterruptions: true,
            forcePreToolSpeech: true,
            apiSchema: { url: 'test-value', authResolvedParams: ['test-value'] },
            followRedirects: true,
            followRedirectsAllowedDomains: ['test-value'],
            type: 'webhook',
          },
        ],
      },
    } as never;
    const wire = agentConfigRequest.jsonOrThrow(value);
    const roundTripped = agentConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit language', () => {
    const value = {
      firstMessage: 'test-value',
      hinglishMode: true,
      dynamicVariables: {},
      disableFirstMessageInterruptions: true,
      maxConversationDurationMessage: 'test-value',
      textBehaviorOverrides: {
        key: { verbosity: 'auto', outputFormat: 'mp3_22050_32', interactionBudget: 'realtime' },
      },
      subagentConfig: {
        agents: [
          {
            timeoutSecs: 10,
            agentId: 'test-value',
            branchId: 'test-value',
            description: 'test-value',
          },
        ],
        selfSubagent: { timeoutSecs: 10, description: 'test-value' },
        preToolSpeech: 'force',
      },
      prompt: {
        prompt: 'test-value',
        llm: 'gpt-4o-mini',
        reasoningEffort: 'none',
        serviceTier: 'standard',
        thinkingBudget: 1,
        enableReasoningSummary: true,
        temperature: 1,
        maxTokens: 1,
        toolIds: ['test-value'],
        toolIdsStrict: true,
        builtInTools: {},
        enableParallelToolCalls: true,
        mcpServerIds: ['test-value'],
        nativeMcpServerIds: ['test-value'],
        knowledgeBase: [{ type: 'file', name: 'test-value', id: 'test-value' }],
        customLlm: { url: 'test-value', modelId: 'test-value', apiVersion: 'test-value' },
        ignoreDefaultPersonality: true,
        rag: {
          enabled: true,
          maxVectorDistance: 1,
          maxDocumentsLength: 1,
          maxRetrievedRagChunksCount: 20,
          numCandidates: 10000,
          queryRewritePromptOverride: 'test-value',
          includeSourceUrls: true,
        },
        timezone: 'test-value',
        backupLlmConfig: { preference: 'default' },
        cascadeTimeoutSeconds: 2,
        tools: [
          {
            name: 'test-value',
            description: 'test-value',
            responseTimeoutSecs: 5,
            disableInterruptions: true,
            forcePreToolSpeech: true,
            apiSchema: { url: 'test-value', authResolvedParams: ['test-value'] },
            followRedirects: true,
            followRedirectsAllowedDomains: ['test-value'],
            type: 'webhook',
          },
        ],
      },
    } as never;
    const wire = agentConfigRequest.jsonOrThrow(value);
    const roundTripped = agentConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit hinglishMode', () => {
    const value = {
      firstMessage: 'test-value',
      language: 'test-value',
      dynamicVariables: {},
      disableFirstMessageInterruptions: true,
      maxConversationDurationMessage: 'test-value',
      textBehaviorOverrides: {
        key: { verbosity: 'auto', outputFormat: 'mp3_22050_32', interactionBudget: 'realtime' },
      },
      subagentConfig: {
        agents: [
          {
            timeoutSecs: 10,
            agentId: 'test-value',
            branchId: 'test-value',
            description: 'test-value',
          },
        ],
        selfSubagent: { timeoutSecs: 10, description: 'test-value' },
        preToolSpeech: 'force',
      },
      prompt: {
        prompt: 'test-value',
        llm: 'gpt-4o-mini',
        reasoningEffort: 'none',
        serviceTier: 'standard',
        thinkingBudget: 1,
        enableReasoningSummary: true,
        temperature: 1,
        maxTokens: 1,
        toolIds: ['test-value'],
        toolIdsStrict: true,
        builtInTools: {},
        enableParallelToolCalls: true,
        mcpServerIds: ['test-value'],
        nativeMcpServerIds: ['test-value'],
        knowledgeBase: [{ type: 'file', name: 'test-value', id: 'test-value' }],
        customLlm: { url: 'test-value', modelId: 'test-value', apiVersion: 'test-value' },
        ignoreDefaultPersonality: true,
        rag: {
          enabled: true,
          maxVectorDistance: 1,
          maxDocumentsLength: 1,
          maxRetrievedRagChunksCount: 20,
          numCandidates: 10000,
          queryRewritePromptOverride: 'test-value',
          includeSourceUrls: true,
        },
        timezone: 'test-value',
        backupLlmConfig: { preference: 'default' },
        cascadeTimeoutSeconds: 2,
        tools: [
          {
            name: 'test-value',
            description: 'test-value',
            responseTimeoutSecs: 5,
            disableInterruptions: true,
            forcePreToolSpeech: true,
            apiSchema: { url: 'test-value', authResolvedParams: ['test-value'] },
            followRedirects: true,
            followRedirectsAllowedDomains: ['test-value'],
            type: 'webhook',
          },
        ],
      },
    } as never;
    const wire = agentConfigRequest.jsonOrThrow(value);
    const roundTripped = agentConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit dynamicVariables', () => {
    const value = {
      firstMessage: 'test-value',
      language: 'test-value',
      hinglishMode: true,
      disableFirstMessageInterruptions: true,
      maxConversationDurationMessage: 'test-value',
      textBehaviorOverrides: {
        key: { verbosity: 'auto', outputFormat: 'mp3_22050_32', interactionBudget: 'realtime' },
      },
      subagentConfig: {
        agents: [
          {
            timeoutSecs: 10,
            agentId: 'test-value',
            branchId: 'test-value',
            description: 'test-value',
          },
        ],
        selfSubagent: { timeoutSecs: 10, description: 'test-value' },
        preToolSpeech: 'force',
      },
      prompt: {
        prompt: 'test-value',
        llm: 'gpt-4o-mini',
        reasoningEffort: 'none',
        serviceTier: 'standard',
        thinkingBudget: 1,
        enableReasoningSummary: true,
        temperature: 1,
        maxTokens: 1,
        toolIds: ['test-value'],
        toolIdsStrict: true,
        builtInTools: {},
        enableParallelToolCalls: true,
        mcpServerIds: ['test-value'],
        nativeMcpServerIds: ['test-value'],
        knowledgeBase: [{ type: 'file', name: 'test-value', id: 'test-value' }],
        customLlm: { url: 'test-value', modelId: 'test-value', apiVersion: 'test-value' },
        ignoreDefaultPersonality: true,
        rag: {
          enabled: true,
          maxVectorDistance: 1,
          maxDocumentsLength: 1,
          maxRetrievedRagChunksCount: 20,
          numCandidates: 10000,
          queryRewritePromptOverride: 'test-value',
          includeSourceUrls: true,
        },
        timezone: 'test-value',
        backupLlmConfig: { preference: 'default' },
        cascadeTimeoutSeconds: 2,
        tools: [
          {
            name: 'test-value',
            description: 'test-value',
            responseTimeoutSecs: 5,
            disableInterruptions: true,
            forcePreToolSpeech: true,
            apiSchema: { url: 'test-value', authResolvedParams: ['test-value'] },
            followRedirects: true,
            followRedirectsAllowedDomains: ['test-value'],
            type: 'webhook',
          },
        ],
      },
    } as never;
    const wire = agentConfigRequest.jsonOrThrow(value);
    const roundTripped = agentConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit disableFirstMessageInterruptions', () => {
    const value = {
      firstMessage: 'test-value',
      language: 'test-value',
      hinglishMode: true,
      dynamicVariables: {},
      maxConversationDurationMessage: 'test-value',
      textBehaviorOverrides: {
        key: { verbosity: 'auto', outputFormat: 'mp3_22050_32', interactionBudget: 'realtime' },
      },
      subagentConfig: {
        agents: [
          {
            timeoutSecs: 10,
            agentId: 'test-value',
            branchId: 'test-value',
            description: 'test-value',
          },
        ],
        selfSubagent: { timeoutSecs: 10, description: 'test-value' },
        preToolSpeech: 'force',
      },
      prompt: {
        prompt: 'test-value',
        llm: 'gpt-4o-mini',
        reasoningEffort: 'none',
        serviceTier: 'standard',
        thinkingBudget: 1,
        enableReasoningSummary: true,
        temperature: 1,
        maxTokens: 1,
        toolIds: ['test-value'],
        toolIdsStrict: true,
        builtInTools: {},
        enableParallelToolCalls: true,
        mcpServerIds: ['test-value'],
        nativeMcpServerIds: ['test-value'],
        knowledgeBase: [{ type: 'file', name: 'test-value', id: 'test-value' }],
        customLlm: { url: 'test-value', modelId: 'test-value', apiVersion: 'test-value' },
        ignoreDefaultPersonality: true,
        rag: {
          enabled: true,
          maxVectorDistance: 1,
          maxDocumentsLength: 1,
          maxRetrievedRagChunksCount: 20,
          numCandidates: 10000,
          queryRewritePromptOverride: 'test-value',
          includeSourceUrls: true,
        },
        timezone: 'test-value',
        backupLlmConfig: { preference: 'default' },
        cascadeTimeoutSeconds: 2,
        tools: [
          {
            name: 'test-value',
            description: 'test-value',
            responseTimeoutSecs: 5,
            disableInterruptions: true,
            forcePreToolSpeech: true,
            apiSchema: { url: 'test-value', authResolvedParams: ['test-value'] },
            followRedirects: true,
            followRedirectsAllowedDomains: ['test-value'],
            type: 'webhook',
          },
        ],
      },
    } as never;
    const wire = agentConfigRequest.jsonOrThrow(value);
    const roundTripped = agentConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit maxConversationDurationMessage', () => {
    const value = {
      firstMessage: 'test-value',
      language: 'test-value',
      hinglishMode: true,
      dynamicVariables: {},
      disableFirstMessageInterruptions: true,
      textBehaviorOverrides: {
        key: { verbosity: 'auto', outputFormat: 'mp3_22050_32', interactionBudget: 'realtime' },
      },
      subagentConfig: {
        agents: [
          {
            timeoutSecs: 10,
            agentId: 'test-value',
            branchId: 'test-value',
            description: 'test-value',
          },
        ],
        selfSubagent: { timeoutSecs: 10, description: 'test-value' },
        preToolSpeech: 'force',
      },
      prompt: {
        prompt: 'test-value',
        llm: 'gpt-4o-mini',
        reasoningEffort: 'none',
        serviceTier: 'standard',
        thinkingBudget: 1,
        enableReasoningSummary: true,
        temperature: 1,
        maxTokens: 1,
        toolIds: ['test-value'],
        toolIdsStrict: true,
        builtInTools: {},
        enableParallelToolCalls: true,
        mcpServerIds: ['test-value'],
        nativeMcpServerIds: ['test-value'],
        knowledgeBase: [{ type: 'file', name: 'test-value', id: 'test-value' }],
        customLlm: { url: 'test-value', modelId: 'test-value', apiVersion: 'test-value' },
        ignoreDefaultPersonality: true,
        rag: {
          enabled: true,
          maxVectorDistance: 1,
          maxDocumentsLength: 1,
          maxRetrievedRagChunksCount: 20,
          numCandidates: 10000,
          queryRewritePromptOverride: 'test-value',
          includeSourceUrls: true,
        },
        timezone: 'test-value',
        backupLlmConfig: { preference: 'default' },
        cascadeTimeoutSeconds: 2,
        tools: [
          {
            name: 'test-value',
            description: 'test-value',
            responseTimeoutSecs: 5,
            disableInterruptions: true,
            forcePreToolSpeech: true,
            apiSchema: { url: 'test-value', authResolvedParams: ['test-value'] },
            followRedirects: true,
            followRedirectsAllowedDomains: ['test-value'],
            type: 'webhook',
          },
        ],
      },
    } as never;
    const wire = agentConfigRequest.jsonOrThrow(value);
    const roundTripped = agentConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit textBehaviorOverrides', () => {
    const value = {
      firstMessage: 'test-value',
      language: 'test-value',
      hinglishMode: true,
      dynamicVariables: {},
      disableFirstMessageInterruptions: true,
      maxConversationDurationMessage: 'test-value',
      subagentConfig: {
        agents: [
          {
            timeoutSecs: 10,
            agentId: 'test-value',
            branchId: 'test-value',
            description: 'test-value',
          },
        ],
        selfSubagent: { timeoutSecs: 10, description: 'test-value' },
        preToolSpeech: 'force',
      },
      prompt: {
        prompt: 'test-value',
        llm: 'gpt-4o-mini',
        reasoningEffort: 'none',
        serviceTier: 'standard',
        thinkingBudget: 1,
        enableReasoningSummary: true,
        temperature: 1,
        maxTokens: 1,
        toolIds: ['test-value'],
        toolIdsStrict: true,
        builtInTools: {},
        enableParallelToolCalls: true,
        mcpServerIds: ['test-value'],
        nativeMcpServerIds: ['test-value'],
        knowledgeBase: [{ type: 'file', name: 'test-value', id: 'test-value' }],
        customLlm: { url: 'test-value', modelId: 'test-value', apiVersion: 'test-value' },
        ignoreDefaultPersonality: true,
        rag: {
          enabled: true,
          maxVectorDistance: 1,
          maxDocumentsLength: 1,
          maxRetrievedRagChunksCount: 20,
          numCandidates: 10000,
          queryRewritePromptOverride: 'test-value',
          includeSourceUrls: true,
        },
        timezone: 'test-value',
        backupLlmConfig: { preference: 'default' },
        cascadeTimeoutSeconds: 2,
        tools: [
          {
            name: 'test-value',
            description: 'test-value',
            responseTimeoutSecs: 5,
            disableInterruptions: true,
            forcePreToolSpeech: true,
            apiSchema: { url: 'test-value', authResolvedParams: ['test-value'] },
            followRedirects: true,
            followRedirectsAllowedDomains: ['test-value'],
            type: 'webhook',
          },
        ],
      },
    } as never;
    const wire = agentConfigRequest.jsonOrThrow(value);
    const roundTripped = agentConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit subagentConfig', () => {
    const value = {
      firstMessage: 'test-value',
      language: 'test-value',
      hinglishMode: true,
      dynamicVariables: {},
      disableFirstMessageInterruptions: true,
      maxConversationDurationMessage: 'test-value',
      textBehaviorOverrides: {
        key: { verbosity: 'auto', outputFormat: 'mp3_22050_32', interactionBudget: 'realtime' },
      },
      prompt: {
        prompt: 'test-value',
        llm: 'gpt-4o-mini',
        reasoningEffort: 'none',
        serviceTier: 'standard',
        thinkingBudget: 1,
        enableReasoningSummary: true,
        temperature: 1,
        maxTokens: 1,
        toolIds: ['test-value'],
        toolIdsStrict: true,
        builtInTools: {},
        enableParallelToolCalls: true,
        mcpServerIds: ['test-value'],
        nativeMcpServerIds: ['test-value'],
        knowledgeBase: [{ type: 'file', name: 'test-value', id: 'test-value' }],
        customLlm: { url: 'test-value', modelId: 'test-value', apiVersion: 'test-value' },
        ignoreDefaultPersonality: true,
        rag: {
          enabled: true,
          maxVectorDistance: 1,
          maxDocumentsLength: 1,
          maxRetrievedRagChunksCount: 20,
          numCandidates: 10000,
          queryRewritePromptOverride: 'test-value',
          includeSourceUrls: true,
        },
        timezone: 'test-value',
        backupLlmConfig: { preference: 'default' },
        cascadeTimeoutSeconds: 2,
        tools: [
          {
            name: 'test-value',
            description: 'test-value',
            responseTimeoutSecs: 5,
            disableInterruptions: true,
            forcePreToolSpeech: true,
            apiSchema: { url: 'test-value', authResolvedParams: ['test-value'] },
            followRedirects: true,
            followRedirectsAllowedDomains: ['test-value'],
            type: 'webhook',
          },
        ],
      },
    } as never;
    const wire = agentConfigRequest.jsonOrThrow(value);
    const roundTripped = agentConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit prompt', () => {
    const value = {
      firstMessage: 'test-value',
      language: 'test-value',
      hinglishMode: true,
      dynamicVariables: {},
      disableFirstMessageInterruptions: true,
      maxConversationDurationMessage: 'test-value',
      textBehaviorOverrides: {
        key: { verbosity: 'auto', outputFormat: 'mp3_22050_32', interactionBudget: 'realtime' },
      },
      subagentConfig: {
        agents: [
          {
            timeoutSecs: 10,
            agentId: 'test-value',
            branchId: 'test-value',
            description: 'test-value',
          },
        ],
        selfSubagent: { timeoutSecs: 10, description: 'test-value' },
        preToolSpeech: 'force',
      },
    } as never;
    const wire = agentConfigRequest.jsonOrThrow(value);
    const roundTripped = agentConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
