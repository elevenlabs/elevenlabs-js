import type * as ElevenLabs from "../../../api/index";
import type { AgentsClient as GeneratedAgentsClient } from "../../../api/resources/conversationalAi/resources/agents/client/Client";
import type { ToolsClient as GeneratedToolsClient } from "../../../api/resources/conversationalAi/resources/tools/client/Client";
import type { BaseClientOptions, BaseRequestOptions, NormalizedClientOptions } from "../../../BaseClient";
import * as serializers from "../../../serialization/index";
import type { Procedure } from "../procedures/Procedure";
import type { AgentProject } from "../project/AgentProject";
import { withoutApiDefaults } from "../tools/apiDefaults";
import { Tool } from "../tools/Tool";
import { sortKeys } from "../workflow/util";
import { Agent, rawWorkflowToolIds } from "./Agent";
import { AgentPushError, type AgentPushResult } from "./errors";
import {
    createMissingProcedures,
    fetchPublishedProcedures,
    loadProcedures,
    type ProcedurePlan,
    type ProcedureScope,
    planProcedures,
    procedureValidationIssues,
    publishedToolIds,
    updateProcedureDrafts,
} from "./procedures";
import { getPath, isObject, isSubset, type WireObject } from "./wire";

export interface AgentPushOptions {
    /**
     * The agent to update. Without it (and without a project that knows the agent), `push` creates a new agent, so
     * keep the returned `agentId`. Not allowed with `project`, which records the id itself.
     */
    agentId?: string;
    /**
     * An agents-as-code project in the CLI's layout. Its `agents.json` and `tools.json` say which agent and tools on
     * the server this definition is; `push` records new ids there and writes the configs it sent.
     */
    project?: AgentProject;
    /** Update this branch of the agent instead of its main branch. */
    branchId?: string;
    /** Describes the new version, for agents with versioning. */
    versionDescription?: string;
    /**
     * Also remove the agent's procedures that aren't in code. Without it they are left alone and reported as
     * `"unmanaged"`. One that a procedure in code still references by id is always kept.
     */
    pruneProcedures?: boolean;
    /** Passed to every API call `push` makes. */
    requestOptions?: BaseRequestOptions;
}

export interface AgentPullOptions {
    /** Writes the agent and its tools into this project, and records their ids. */
    project?: AgentProject;
    /** Pull this branch instead of the main one. */
    branchId?: string;
    /** Passed to every API call `pull` makes. */
    requestOptions?: BaseRequestOptions;
}

interface Clients {
    agents: GeneratedAgentsClient;
    tools: GeneratedToolsClient;
    /** The client's options, for the one procedure call the generated client doesn't have. */
    options: NormalizedClientOptions<BaseClientOptions>;
}

const SERIALIZER_OPTIONS = {
    unrecognizedObjectKeys: "passthrough",
    allowUnrecognizedUnionMembers: true,
    allowUnrecognizedEnumValues: true,
} as const;

/** The steps of `agents.push()`. See `AgentsClient.push` for what it does. */
export async function pushAgent(clients: Clients, agent: Agent, options: AgentPushOptions): Promise<AgentPushResult> {
    const { project, branchId, versionDescription, requestOptions } = options;
    if (project !== undefined && options.agentId !== undefined) {
        throw new Error("Pass agentId or project to agents.push(), not both: the project records the agent's id");
    }
    agent.validate();
    project?._checkBranch(agent, branchId);

    const tools = agent.tools();
    const agentId = project !== undefined ? project.agentId(agent) : options.agentId;
    const procedures = agent.procedures();
    const manageProcedures = procedures.length > 0 || options.pruneProcedures === true;
    const result: AgentPushError["result"] = { tools: {}, procedures: {} };
    const procedureIds: Record<string, string> = {};
    const ids: Record<string, string> = {};
    let step = "Couldn't read the agent's tools";
    try {
        // The tools the agent already uses. With a project they're matched by recorded id; without one, by name
        // among the tools this agent uses, so a same-named tool another agent uses is never touched.
        const inUse =
            agentId === undefined
                ? []
                : branchId !== undefined
                  ? await toolsOnBranch(clients, agentId, branchId, requestOptions)
                  : await listToolsUsedBy(clients.tools, agentId, requestOptions);
        // Procedures are read and checked before the first write, so a push that can't finish doesn't start.
        let scope: ProcedureScope | undefined;
        let plan: ProcedurePlan = { matched: new Map(), kept: [], removed: [] };
        // Tools only a procedure references aren't in the agent's tool_ids, so they aren't in `inUse`.
        const procedureTools: ElevenLabs.ToolResponseModel[] = [];
        if (manageProcedures && agentId !== undefined) {
            step = "Couldn't read the agent's procedures";
            scope = await procedureScope(clients, agentId, branchId ?? project?._mainBranchId(agent), requestOptions);
            const listed = await scope.client.list(agentId, scope.branchId, {}, requestOptions);
            step = "Couldn't push the agent's procedures";
            plan = planProcedures(
                procedures,
                listed.procedures,
                (procedure) => project?.procedureId(agent, procedure, branchId),
                options.pruneProcedures === true,
            );
            if (project === undefined) {
                // Without a project tools are matched by name, so these have to be known too, or a tool that only a
                // free-form procedure references would be created again on every push.
                step = "Couldn't read the tools the agent's procedures use";
                const seen = new Set(inUse.map((t) => t.id));
                for (const id of listed.procedures.flatMap((r) => r.referencedToolIds ?? [])) {
                    if (seen.has(id)) {
                        continue;
                    }
                    seen.add(id);
                    try {
                        procedureTools.push(await clients.tools.get(id, {}, requestOptions));
                    } catch (err) {
                        if ((err as { statusCode?: number }).statusCode !== 404) {
                            throw err;
                        }
                    }
                }
            }
        }

        const usedByName = new Map<string, ElevenLabs.ToolResponseModel>();
        // The agent's own tools win a name both have.
        for (const remote of [...procedureTools, ...inUse]) {
            usedByName.set(toolName(remote), remote);
        }

        for (const tool of tools) {
            const knownId = project !== undefined ? project.toolId(tool) : usedByName.get(tool.name)?.id;
            let remote: ElevenLabs.ToolResponseModel | undefined;
            if (knownId !== undefined) {
                step = `Couldn't read tool "${tool.name}" (${knownId})`;
                remote =
                    [...inUse, ...procedureTools].find((t) => t.id === knownId) ??
                    (await clients.tools.get(knownId, {}, requestOptions));
            }
            const config = project?._unchangedRaw(tool) ?? toolWire(tool);
            const body = { ...requestOptions, additionalBodyParameters: { tool_config: config } };
            if (remote !== undefined && sameTool(remote, tool, config)) {
                ids[tool.name] = remote.id;
                result.tools[tool.name] = { id: remote.id, action: "unchanged" };
                // The server already matches, but the project may hold an older definition: bring it up to date.
                project?._recordTool(tool, remote.id, config);
                continue;
            }
            if (remote !== undefined) {
                step = `Couldn't update tool "${tool.name}" (${remote.id})`;
                await clients.tools.update(remote.id, tool.build(), body);
                ids[tool.name] = remote.id;
                result.tools[tool.name] = { id: remote.id, action: "updated" };
            } else {
                step = `Couldn't create tool "${tool.name}"`;
                const created = await clients.tools.create(tool.build(), body);
                ids[tool.name] = created.id;
                result.tools[tool.name] = { id: created.id, action: "created" };
            }
            project?._recordTool(tool, ids[tool.name], config);
        }

        // The typed body goes through the generated client; the API-format config, sent as extra body parameters,
        // replaces its top-level fields, so settings this SDK doesn't model reach the API too.
        const config = agent.toJSON({ toolIds: ids });

        // Every id the new config still uses, wherever it is: the agent's tool_ids and the workflow's nodes.
        const promptIds = getPath(config, ["conversation_config", "agent", "prompt", "tool_ids"]);
        const kept = new Set([
            ...(Array.isArray(promptIds) ? (promptIds as string[]) : []),
            ...rawWorkflowToolIds(isObject(config.workflow) ? config.workflow : undefined),
        ]);
        for (const remote of inUse) {
            if (!kept.has(remote.id) && result.tools[toolName(remote)] === undefined) {
                result.tools[toolName(remote)] = { id: remote.id, action: "detached" };
            }
        }

        const typed = agent.build({ toolIds: ids });
        const body = { ...requestOptions, additionalBodyParameters: config };
        let id: string;
        let versionId: string | undefined;
        if (agentId === undefined) {
            step = `Couldn't create agent "${agent.name}"`;
            id = (await clients.agents.create(typed, body)).agentId;
            result.action = "created";
            result.agentId = id;
            // Recorded now, so the id isn't lost if a later step fails.
            project?._recordAgent(agent, id, config, { branchId });
        } else {
            id = agentId;
            result.action = "updated";
            result.agentId = id;
        }

        if (manageProcedures) {
            // A new agent has to exist before its procedures can.
            if (scope === undefined) {
                step = "Couldn't read the new agent's branch";
                scope = await procedureScope(clients, id, undefined, requestOptions);
            }
            step = "Couldn't push the agent's procedures";
            const onStep = (next: string): void => {
                step = next;
            };
            const isNew = new Set<Procedure>();
            const resolved = { toolIds: ids, procedureIds };
            try {
                await createMissingProcedures(scope, procedures, plan, result, onStep, procedureIds, isNew);
            } catch (err) {
                // Keep the ids of the ones that were created, so the next push updates them instead of making more.
                recordCreated(project, agent, branchId, procedures, resolved);
                throw err;
            }
            project?._recordProcedures(
                agent,
                branchId,
                procedures.map((procedure) => ({
                    procedure,
                    id: procedureIds[procedure.name],
                    config: procedure.toJSON(resolved),
                })),
            );
            await updateProcedureDrafts(scope, procedures, plan, isNew, resolved, result, onStep);
        }

        // The update publishes the procedure drafts with it: it carries no `procedures` field.
        if (agentId !== undefined || manageProcedures) {
            step = manageProcedures
                ? `Couldn't publish agent "${agent.name}" (${id})`
                : `Couldn't update agent "${agent.name}" (${id})`;
            const updated = await clients.agents.update(id, { ...typed, branchId, versionDescription }, body);
            versionId = updated.versionId;
            project?._recordAgent(agent, id, config, { branchId, versionId });
        }
    } catch (err) {
        await saveQuietly(project);
        const issues = procedureValidationIssues(err, procedureIds);
        throw new AgentPushError(
            issues === undefined ? step : `${step}: its procedures failed validation and nothing was published`,
            result,
            err,
            issues,
        );
    }
    if (project?.dir !== undefined) {
        await project.save();
    }
    return result as AgentPushResult;
}

/** The steps of `agents.pull()`. */
export async function pullAgent(clients: Clients, agentId: string, options: AgentPullOptions): Promise<Agent> {
    const { project, branchId, requestOptions } = options;
    project?._checkBranchById(agentId, branchId);
    // Without the nodes and edges the API compiles from structured procedures: they aren't authored.
    const response = await clients.agents.get(
        agentId,
        { branchId, includeProcedureGeneratedWorkflowElements: false },
        requestOptions,
    );
    const live = serializers.GetAgentResponseModel.jsonOrThrow(response, SERIALIZER_OPTIONS) as unknown as WireObject;
    // The CLI's pulled-config shape: these keys only, so ids and server metadata stay out of the file.
    const config: WireObject = {
        name: live.name,
        conversation_config: live.conversation_config ?? {},
        platform_settings: live.platform_settings ?? {},
        tags: live.tags ?? [],
    };
    if (isObject(live.workflow)) {
        config.workflow = live.workflow;
    }

    const procedureBranch = branchId ?? response.mainBranchId;
    const published =
        procedureBranch === undefined
            ? []
            : await fetchPublishedProcedures(
                  { client: clients.agents.procedures, agentId, branchId: procedureBranch, requestOptions },
                  (await clients.agents.procedures.list(agentId, procedureBranch, {}, requestOptions)).procedures,
              );
    // A free-form procedure can reference a tool that isn't attached to the agent.
    const wanted = [...new Set([...toolIdsIn(config), ...publishedToolIds(published)])];
    const toolsById = new Map<string, Tool>();
    const toolConfigs = new Map<string, WireObject>();
    for (const id of wanted) {
        const remote = await clients.tools.get(id, {}, requestOptions);
        const wire = serializers.ToolResponseModelToolConfig.jsonOrThrow(remote.toolConfig, SERIALIZER_OPTIONS);
        const tool = Tool.fromJSON(wire as object);
        // tools.json lists webhook and client tools; others (MCP...) stay attached by id.
        if (tool.kind === "webhook" || tool.kind === "client") {
            toolsById.set(id, tool);
            toolConfigs.set(id, sortKeys(wire) as WireObject);
        }
    }

    const pulled = loadProcedures(published, toolsById);
    const agent = Agent.fromJSON(config, { toolsById, procedures: pulled.map(({ procedure }) => procedure) });
    if (project !== undefined) {
        for (const [id, tool] of toolsById) {
            project._recordTool(tool, id, toolConfigs.get(id) as WireObject, "id");
        }
        project._recordAgent(agent, agentId, config, { branchId, versionId: response.versionId, matchBy: "id" });
        const resolved = {
            toolIds: Object.fromEntries([...toolsById].map(([id, tool]) => [tool.name, id])),
            procedureIds: Object.fromEntries(pulled.map(({ procedure, id }) => [procedure.name, id])),
        };
        project._recordProcedures(
            agent,
            branchId,
            pulled.map(({ procedure, id }) => ({ procedure, id, config: procedure.toJSON(resolved) })),
            { agentId },
        );
        if (project.dir !== undefined) {
            await project.save();
        }
    }
    return agent;
}

/** Every tool id an agent config uses, in the agent's `tool_ids` and the workflow's nodes, once each, in order. */
function toolIdsIn(config: WireObject): string[] {
    const toolIds = getPath(config, ["conversation_config", "agent", "prompt", "tool_ids"]);
    return [
        ...new Set([
            ...(Array.isArray(toolIds) ? (toolIds as string[]) : []),
            ...rawWorkflowToolIds(isObject(config.workflow) ? config.workflow : undefined),
        ]),
    ];
}

/**
 * The tools a branch of the agent uses. The tools API's `usedByAgentId` covers the main branch only, so they come from
 * the branch's config, by id.
 */
async function toolsOnBranch(
    clients: Clients,
    agentId: string,
    branchId: string,
    requestOptions: BaseRequestOptions | undefined,
): Promise<ElevenLabs.ToolResponseModel[]> {
    const branch = await clients.agents.get(
        agentId,
        { branchId, includeProcedureGeneratedWorkflowElements: false },
        requestOptions,
    );
    const wire = serializers.GetAgentResponseModel.jsonOrThrow(branch, SERIALIZER_OPTIONS) as unknown as WireObject;
    const tools: ElevenLabs.ToolResponseModel[] = [];
    for (const id of toolIdsIn(wire)) {
        tools.push(await clients.tools.get(id, {}, requestOptions));
    }
    return tools;
}

/** The branch an agent's procedures are read and written on: the one given, else the agent's main branch. */
async function procedureScope(
    clients: Clients,
    agentId: string,
    branchId: string | undefined,
    requestOptions: BaseRequestOptions | undefined,
): Promise<ProcedureScope> {
    const branch = branchId ?? (await clients.agents.get(agentId, {}, requestOptions)).mainBranchId;
    if (branch === undefined) {
        throw new Error("The agent has no branch to hold procedures; pass branchId");
    }
    return {
        client: clients.agents.procedures,
        options: clients.options,
        agentId,
        branchId: branch,
        requestOptions,
    };
}

async function listToolsUsedBy(
    tools: GeneratedToolsClient,
    agentId: string,
    requestOptions: BaseRequestOptions | undefined,
): Promise<ElevenLabs.ToolResponseModel[]> {
    const all: ElevenLabs.ToolResponseModel[] = [];
    let cursor: string | undefined;
    do {
        const page = await tools.list({ usedByAgentId: agentId, pageSize: 100, cursor }, requestOptions);
        all.push(...page.tools);
        cursor = page.hasMore ? page.nextCursor : undefined;
    } while (cursor !== undefined);
    return all;
}

function toolName(remote: ElevenLabs.ToolResponseModel): string {
    return (remote.toolConfig as { name?: string }).name ?? remote.id;
}

function toolWire(tool: Tool): WireObject {
    return sortKeys(
        serializers.ToolRequestModelToolConfig.jsonOrThrow(tool.buildConfig(), SERIALIZER_OPTIONS),
    ) as WireObject;
}

/**
 * Whether the server already has this tool as defined. Modeled fields are compared through the builder, so both sides
 * normalize alike, and without the defaults the API fills into a stored tool, which a tool built in code doesn't
 * carry. The config to send must also be contained in the server's, so a change to a field the builder doesn't model
 * still counts.
 */
function sameTool(remote: ElevenLabs.ToolResponseModel, tool: Tool, config: WireObject): boolean {
    try {
        const wire = serializers.ToolResponseModelToolConfig.jsonOrThrow(remote.toolConfig, SERIALIZER_OPTIONS);
        const canonical = (t: Tool): string => JSON.stringify(sortKeys(withoutApiDefaults(t.toJSON())));
        return canonical(Tool.fromResponse(remote)) === canonical(tool) && isSubset(config, wire);
    } catch {
        return false;
    }
}

/**
 * Records the procedures that have an id after a create pass that failed part-way. One whose config can't resolve
 * yet, because it references a procedure that wasn't created, is left for the next push to match by name.
 */
function recordCreated(
    project: AgentProject | undefined,
    agent: Agent,
    branchId: string | undefined,
    procedures: Procedure[],
    resolved: { toolIds: Record<string, string>; procedureIds: Record<string, string> },
): void {
    if (project === undefined) {
        return;
    }
    const recorded: { procedure: Procedure; id: string; config: WireObject }[] = [];
    for (const procedure of procedures) {
        const id = resolved.procedureIds[procedure.name];
        if (id === undefined) {
            continue;
        }
        try {
            recorded.push({ procedure, id, config: procedure.toJSON(resolved) as WireObject });
        } catch {
            // Unresolved reference.
        }
    }
    try {
        project._recordProcedures(agent, branchId, recorded, { keepOthers: true });
    } catch {
        // The create error is the one to report.
    }
}

async function saveQuietly(project: AgentProject | undefined): Promise<void> {
    if (project?.dir === undefined) {
        return;
    }
    try {
        await project.save();
    } catch {
        // The push error is the one to report; the ids it carries are in the thrown result.
    }
}
