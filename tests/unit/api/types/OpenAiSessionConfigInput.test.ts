import { describe, it, expect } from '@jest/globals';
import {
  openAiSessionConfigInput,
  openAiSessionConfigInputRequest,
  openAiSessionConfigInputResponse,
} from '../../../../src/api/types/OpenAiSessionConfigInput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('OpenAiSessionConfigInput', () => {
  it('round-trips fully populated', () => {
    const value = {
      type: 'realtime',
      model: 'eleven_realtime_v1_mini',
      instructions: 'test-value',
      outputModalities: ['test-value'],
      audio: { input: {}, output: { voice: 'test-value' } },
      tools: [
        {
          name: 'test-value',
          description: 'test-value',
          parameters: { key: {} },
          responseTimeoutSecs: 1,
          type: 'function',
        },
      ],
      toolChoice: 'test-value',
      temperature: 1,
      maxResponseOutputTokens: 1,
      maxDurationSeconds: 60,
      turnDetection: {
        createResponse: true,
        interruptResponse: true,
        threshold: 1,
        prefixPaddingMs: 1,
        silenceDurationMs: 1,
        turnTimeout: 1,
      },
      tracing: 'auto',
      include: ['test-value'],
      parallelToolCalls: true,
      reasoning: { key: {} },
      truncation: 'test-value',
      prompt: { key: {} },
    } as never;
    const wire = openAiSessionConfigInputRequest.jsonOrThrow(value);
    const roundTripped = openAiSessionConfigInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit type', () => {
    const value = {
      model: 'eleven_realtime_v1_mini',
      instructions: 'test-value',
      outputModalities: ['test-value'],
      audio: { input: {}, output: { voice: 'test-value' } },
      tools: [
        {
          name: 'test-value',
          description: 'test-value',
          parameters: { key: {} },
          responseTimeoutSecs: 1,
          type: 'function',
        },
      ],
      toolChoice: 'test-value',
      temperature: 1,
      maxResponseOutputTokens: 1,
      maxDurationSeconds: 60,
      turnDetection: {
        createResponse: true,
        interruptResponse: true,
        threshold: 1,
        prefixPaddingMs: 1,
        silenceDurationMs: 1,
        turnTimeout: 1,
      },
      tracing: 'auto',
      include: ['test-value'],
      parallelToolCalls: true,
      reasoning: { key: {} },
      truncation: 'test-value',
      prompt: { key: {} },
    } as never;
    const wire = openAiSessionConfigInputRequest.jsonOrThrow(value);
    const roundTripped = openAiSessionConfigInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit model', () => {
    const value = {
      type: 'realtime',
      instructions: 'test-value',
      outputModalities: ['test-value'],
      audio: { input: {}, output: { voice: 'test-value' } },
      tools: [
        {
          name: 'test-value',
          description: 'test-value',
          parameters: { key: {} },
          responseTimeoutSecs: 1,
          type: 'function',
        },
      ],
      toolChoice: 'test-value',
      temperature: 1,
      maxResponseOutputTokens: 1,
      maxDurationSeconds: 60,
      turnDetection: {
        createResponse: true,
        interruptResponse: true,
        threshold: 1,
        prefixPaddingMs: 1,
        silenceDurationMs: 1,
        turnTimeout: 1,
      },
      tracing: 'auto',
      include: ['test-value'],
      parallelToolCalls: true,
      reasoning: { key: {} },
      truncation: 'test-value',
      prompt: { key: {} },
    } as never;
    const wire = openAiSessionConfigInputRequest.jsonOrThrow(value);
    const roundTripped = openAiSessionConfigInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit instructions', () => {
    const value = {
      type: 'realtime',
      model: 'eleven_realtime_v1_mini',
      outputModalities: ['test-value'],
      audio: { input: {}, output: { voice: 'test-value' } },
      tools: [
        {
          name: 'test-value',
          description: 'test-value',
          parameters: { key: {} },
          responseTimeoutSecs: 1,
          type: 'function',
        },
      ],
      toolChoice: 'test-value',
      temperature: 1,
      maxResponseOutputTokens: 1,
      maxDurationSeconds: 60,
      turnDetection: {
        createResponse: true,
        interruptResponse: true,
        threshold: 1,
        prefixPaddingMs: 1,
        silenceDurationMs: 1,
        turnTimeout: 1,
      },
      tracing: 'auto',
      include: ['test-value'],
      parallelToolCalls: true,
      reasoning: { key: {} },
      truncation: 'test-value',
      prompt: { key: {} },
    } as never;
    const wire = openAiSessionConfigInputRequest.jsonOrThrow(value);
    const roundTripped = openAiSessionConfigInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit outputModalities', () => {
    const value = {
      type: 'realtime',
      model: 'eleven_realtime_v1_mini',
      instructions: 'test-value',
      audio: { input: {}, output: { voice: 'test-value' } },
      tools: [
        {
          name: 'test-value',
          description: 'test-value',
          parameters: { key: {} },
          responseTimeoutSecs: 1,
          type: 'function',
        },
      ],
      toolChoice: 'test-value',
      temperature: 1,
      maxResponseOutputTokens: 1,
      maxDurationSeconds: 60,
      turnDetection: {
        createResponse: true,
        interruptResponse: true,
        threshold: 1,
        prefixPaddingMs: 1,
        silenceDurationMs: 1,
        turnTimeout: 1,
      },
      tracing: 'auto',
      include: ['test-value'],
      parallelToolCalls: true,
      reasoning: { key: {} },
      truncation: 'test-value',
      prompt: { key: {} },
    } as never;
    const wire = openAiSessionConfigInputRequest.jsonOrThrow(value);
    const roundTripped = openAiSessionConfigInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit audio', () => {
    const value = {
      type: 'realtime',
      model: 'eleven_realtime_v1_mini',
      instructions: 'test-value',
      outputModalities: ['test-value'],
      tools: [
        {
          name: 'test-value',
          description: 'test-value',
          parameters: { key: {} },
          responseTimeoutSecs: 1,
          type: 'function',
        },
      ],
      toolChoice: 'test-value',
      temperature: 1,
      maxResponseOutputTokens: 1,
      maxDurationSeconds: 60,
      turnDetection: {
        createResponse: true,
        interruptResponse: true,
        threshold: 1,
        prefixPaddingMs: 1,
        silenceDurationMs: 1,
        turnTimeout: 1,
      },
      tracing: 'auto',
      include: ['test-value'],
      parallelToolCalls: true,
      reasoning: { key: {} },
      truncation: 'test-value',
      prompt: { key: {} },
    } as never;
    const wire = openAiSessionConfigInputRequest.jsonOrThrow(value);
    const roundTripped = openAiSessionConfigInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit tools', () => {
    const value = {
      type: 'realtime',
      model: 'eleven_realtime_v1_mini',
      instructions: 'test-value',
      outputModalities: ['test-value'],
      audio: { input: {}, output: { voice: 'test-value' } },
      toolChoice: 'test-value',
      temperature: 1,
      maxResponseOutputTokens: 1,
      maxDurationSeconds: 60,
      turnDetection: {
        createResponse: true,
        interruptResponse: true,
        threshold: 1,
        prefixPaddingMs: 1,
        silenceDurationMs: 1,
        turnTimeout: 1,
      },
      tracing: 'auto',
      include: ['test-value'],
      parallelToolCalls: true,
      reasoning: { key: {} },
      truncation: 'test-value',
      prompt: { key: {} },
    } as never;
    const wire = openAiSessionConfigInputRequest.jsonOrThrow(value);
    const roundTripped = openAiSessionConfigInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit toolChoice', () => {
    const value = {
      type: 'realtime',
      model: 'eleven_realtime_v1_mini',
      instructions: 'test-value',
      outputModalities: ['test-value'],
      audio: { input: {}, output: { voice: 'test-value' } },
      tools: [
        {
          name: 'test-value',
          description: 'test-value',
          parameters: { key: {} },
          responseTimeoutSecs: 1,
          type: 'function',
        },
      ],
      temperature: 1,
      maxResponseOutputTokens: 1,
      maxDurationSeconds: 60,
      turnDetection: {
        createResponse: true,
        interruptResponse: true,
        threshold: 1,
        prefixPaddingMs: 1,
        silenceDurationMs: 1,
        turnTimeout: 1,
      },
      tracing: 'auto',
      include: ['test-value'],
      parallelToolCalls: true,
      reasoning: { key: {} },
      truncation: 'test-value',
      prompt: { key: {} },
    } as never;
    const wire = openAiSessionConfigInputRequest.jsonOrThrow(value);
    const roundTripped = openAiSessionConfigInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit temperature', () => {
    const value = {
      type: 'realtime',
      model: 'eleven_realtime_v1_mini',
      instructions: 'test-value',
      outputModalities: ['test-value'],
      audio: { input: {}, output: { voice: 'test-value' } },
      tools: [
        {
          name: 'test-value',
          description: 'test-value',
          parameters: { key: {} },
          responseTimeoutSecs: 1,
          type: 'function',
        },
      ],
      toolChoice: 'test-value',
      maxResponseOutputTokens: 1,
      maxDurationSeconds: 60,
      turnDetection: {
        createResponse: true,
        interruptResponse: true,
        threshold: 1,
        prefixPaddingMs: 1,
        silenceDurationMs: 1,
        turnTimeout: 1,
      },
      tracing: 'auto',
      include: ['test-value'],
      parallelToolCalls: true,
      reasoning: { key: {} },
      truncation: 'test-value',
      prompt: { key: {} },
    } as never;
    const wire = openAiSessionConfigInputRequest.jsonOrThrow(value);
    const roundTripped = openAiSessionConfigInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit maxResponseOutputTokens', () => {
    const value = {
      type: 'realtime',
      model: 'eleven_realtime_v1_mini',
      instructions: 'test-value',
      outputModalities: ['test-value'],
      audio: { input: {}, output: { voice: 'test-value' } },
      tools: [
        {
          name: 'test-value',
          description: 'test-value',
          parameters: { key: {} },
          responseTimeoutSecs: 1,
          type: 'function',
        },
      ],
      toolChoice: 'test-value',
      temperature: 1,
      maxDurationSeconds: 60,
      turnDetection: {
        createResponse: true,
        interruptResponse: true,
        threshold: 1,
        prefixPaddingMs: 1,
        silenceDurationMs: 1,
        turnTimeout: 1,
      },
      tracing: 'auto',
      include: ['test-value'],
      parallelToolCalls: true,
      reasoning: { key: {} },
      truncation: 'test-value',
      prompt: { key: {} },
    } as never;
    const wire = openAiSessionConfigInputRequest.jsonOrThrow(value);
    const roundTripped = openAiSessionConfigInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit maxDurationSeconds', () => {
    const value = {
      type: 'realtime',
      model: 'eleven_realtime_v1_mini',
      instructions: 'test-value',
      outputModalities: ['test-value'],
      audio: { input: {}, output: { voice: 'test-value' } },
      tools: [
        {
          name: 'test-value',
          description: 'test-value',
          parameters: { key: {} },
          responseTimeoutSecs: 1,
          type: 'function',
        },
      ],
      toolChoice: 'test-value',
      temperature: 1,
      maxResponseOutputTokens: 1,
      turnDetection: {
        createResponse: true,
        interruptResponse: true,
        threshold: 1,
        prefixPaddingMs: 1,
        silenceDurationMs: 1,
        turnTimeout: 1,
      },
      tracing: 'auto',
      include: ['test-value'],
      parallelToolCalls: true,
      reasoning: { key: {} },
      truncation: 'test-value',
      prompt: { key: {} },
    } as never;
    const wire = openAiSessionConfigInputRequest.jsonOrThrow(value);
    const roundTripped = openAiSessionConfigInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit turnDetection', () => {
    const value = {
      type: 'realtime',
      model: 'eleven_realtime_v1_mini',
      instructions: 'test-value',
      outputModalities: ['test-value'],
      audio: { input: {}, output: { voice: 'test-value' } },
      tools: [
        {
          name: 'test-value',
          description: 'test-value',
          parameters: { key: {} },
          responseTimeoutSecs: 1,
          type: 'function',
        },
      ],
      toolChoice: 'test-value',
      temperature: 1,
      maxResponseOutputTokens: 1,
      maxDurationSeconds: 60,
      tracing: 'auto',
      include: ['test-value'],
      parallelToolCalls: true,
      reasoning: { key: {} },
      truncation: 'test-value',
      prompt: { key: {} },
    } as never;
    const wire = openAiSessionConfigInputRequest.jsonOrThrow(value);
    const roundTripped = openAiSessionConfigInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit tracing', () => {
    const value = {
      type: 'realtime',
      model: 'eleven_realtime_v1_mini',
      instructions: 'test-value',
      outputModalities: ['test-value'],
      audio: { input: {}, output: { voice: 'test-value' } },
      tools: [
        {
          name: 'test-value',
          description: 'test-value',
          parameters: { key: {} },
          responseTimeoutSecs: 1,
          type: 'function',
        },
      ],
      toolChoice: 'test-value',
      temperature: 1,
      maxResponseOutputTokens: 1,
      maxDurationSeconds: 60,
      turnDetection: {
        createResponse: true,
        interruptResponse: true,
        threshold: 1,
        prefixPaddingMs: 1,
        silenceDurationMs: 1,
        turnTimeout: 1,
      },
      include: ['test-value'],
      parallelToolCalls: true,
      reasoning: { key: {} },
      truncation: 'test-value',
      prompt: { key: {} },
    } as never;
    const wire = openAiSessionConfigInputRequest.jsonOrThrow(value);
    const roundTripped = openAiSessionConfigInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit include', () => {
    const value = {
      type: 'realtime',
      model: 'eleven_realtime_v1_mini',
      instructions: 'test-value',
      outputModalities: ['test-value'],
      audio: { input: {}, output: { voice: 'test-value' } },
      tools: [
        {
          name: 'test-value',
          description: 'test-value',
          parameters: { key: {} },
          responseTimeoutSecs: 1,
          type: 'function',
        },
      ],
      toolChoice: 'test-value',
      temperature: 1,
      maxResponseOutputTokens: 1,
      maxDurationSeconds: 60,
      turnDetection: {
        createResponse: true,
        interruptResponse: true,
        threshold: 1,
        prefixPaddingMs: 1,
        silenceDurationMs: 1,
        turnTimeout: 1,
      },
      tracing: 'auto',
      parallelToolCalls: true,
      reasoning: { key: {} },
      truncation: 'test-value',
      prompt: { key: {} },
    } as never;
    const wire = openAiSessionConfigInputRequest.jsonOrThrow(value);
    const roundTripped = openAiSessionConfigInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit parallelToolCalls', () => {
    const value = {
      type: 'realtime',
      model: 'eleven_realtime_v1_mini',
      instructions: 'test-value',
      outputModalities: ['test-value'],
      audio: { input: {}, output: { voice: 'test-value' } },
      tools: [
        {
          name: 'test-value',
          description: 'test-value',
          parameters: { key: {} },
          responseTimeoutSecs: 1,
          type: 'function',
        },
      ],
      toolChoice: 'test-value',
      temperature: 1,
      maxResponseOutputTokens: 1,
      maxDurationSeconds: 60,
      turnDetection: {
        createResponse: true,
        interruptResponse: true,
        threshold: 1,
        prefixPaddingMs: 1,
        silenceDurationMs: 1,
        turnTimeout: 1,
      },
      tracing: 'auto',
      include: ['test-value'],
      reasoning: { key: {} },
      truncation: 'test-value',
      prompt: { key: {} },
    } as never;
    const wire = openAiSessionConfigInputRequest.jsonOrThrow(value);
    const roundTripped = openAiSessionConfigInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit reasoning', () => {
    const value = {
      type: 'realtime',
      model: 'eleven_realtime_v1_mini',
      instructions: 'test-value',
      outputModalities: ['test-value'],
      audio: { input: {}, output: { voice: 'test-value' } },
      tools: [
        {
          name: 'test-value',
          description: 'test-value',
          parameters: { key: {} },
          responseTimeoutSecs: 1,
          type: 'function',
        },
      ],
      toolChoice: 'test-value',
      temperature: 1,
      maxResponseOutputTokens: 1,
      maxDurationSeconds: 60,
      turnDetection: {
        createResponse: true,
        interruptResponse: true,
        threshold: 1,
        prefixPaddingMs: 1,
        silenceDurationMs: 1,
        turnTimeout: 1,
      },
      tracing: 'auto',
      include: ['test-value'],
      parallelToolCalls: true,
      truncation: 'test-value',
      prompt: { key: {} },
    } as never;
    const wire = openAiSessionConfigInputRequest.jsonOrThrow(value);
    const roundTripped = openAiSessionConfigInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit truncation', () => {
    const value = {
      type: 'realtime',
      model: 'eleven_realtime_v1_mini',
      instructions: 'test-value',
      outputModalities: ['test-value'],
      audio: { input: {}, output: { voice: 'test-value' } },
      tools: [
        {
          name: 'test-value',
          description: 'test-value',
          parameters: { key: {} },
          responseTimeoutSecs: 1,
          type: 'function',
        },
      ],
      toolChoice: 'test-value',
      temperature: 1,
      maxResponseOutputTokens: 1,
      maxDurationSeconds: 60,
      turnDetection: {
        createResponse: true,
        interruptResponse: true,
        threshold: 1,
        prefixPaddingMs: 1,
        silenceDurationMs: 1,
        turnTimeout: 1,
      },
      tracing: 'auto',
      include: ['test-value'],
      parallelToolCalls: true,
      reasoning: { key: {} },
      prompt: { key: {} },
    } as never;
    const wire = openAiSessionConfigInputRequest.jsonOrThrow(value);
    const roundTripped = openAiSessionConfigInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit prompt', () => {
    const value = {
      type: 'realtime',
      model: 'eleven_realtime_v1_mini',
      instructions: 'test-value',
      outputModalities: ['test-value'],
      audio: { input: {}, output: { voice: 'test-value' } },
      tools: [
        {
          name: 'test-value',
          description: 'test-value',
          parameters: { key: {} },
          responseTimeoutSecs: 1,
          type: 'function',
        },
      ],
      toolChoice: 'test-value',
      temperature: 1,
      maxResponseOutputTokens: 1,
      maxDurationSeconds: 60,
      turnDetection: {
        createResponse: true,
        interruptResponse: true,
        threshold: 1,
        prefixPaddingMs: 1,
        silenceDurationMs: 1,
        turnTimeout: 1,
      },
      tracing: 'auto',
      include: ['test-value'],
      parallelToolCalls: true,
      reasoning: { key: {} },
      truncation: 'test-value',
    } as never;
    const wire = openAiSessionConfigInputRequest.jsonOrThrow(value);
    const roundTripped = openAiSessionConfigInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
