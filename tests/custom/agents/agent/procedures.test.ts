import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { describe, expect, it } from "@jest/globals";
import {
    Agent,
    AgentProject,
    AgentPushError,
    AgentValidationError,
    Expr,
    Procedure,
    Schema,
    SystemTool,
    Tool,
} from "../../../../src";
import { FakeServer, MAIN_BRANCH } from "./fakeServer";

const PROJECT = join(__dirname, "../../../../docs/agents-as-code/fixtures/project/procedures");
const BASE = `/v1/convai/agents/agent_new_2/branches/${MAIN_BRANCH}/procedures`;

function readTree(dir: string): Record<string, string> {
    const files: Record<string, string> = {};
    const walk = (current: string): void => {
        for (const name of readdirSync(current)) {
            const path = join(current, name);
            if (statSync(path).isDirectory()) {
                walk(path);
            } else {
                files[relative(dir, path)] = readFileSync(path, "utf8");
            }
        }
    };
    walk(dir);
    return files;
}

const getOrder = () =>
    Tool.webhook("get_order", "Look up an order by its number")
        .get("https://api.example.com/orders/{order_id}")
        .pathParam("order_id", Schema.string().describe("The order number"));

/** A folder holding a structured procedure that calls a tool and a sub-procedure, plus a free-form one. */
function supportAgent(tool: Tool = getOrder()): Agent {
    const escalate = Procedure.structured("Escalate").tell("Say you are passing the case to a colleague.");
    const cancel = Procedure.structured("Cancel order", { trigger: "When the user asks to cancel an order" })
        .ask("Ask the user for their order ID.")
        .tool(tool, { onFailure: (h) => h.subProcedure(escalate) })
        .endCall();
    const refunds = Procedure.freeForm("Refund policy", { trigger: "When the user asks about refunds" })
        .write("Look the order up with ")
        .tool(tool)
        .write(", or run ")
        .procedure(cancel)
        .write(".");
    const orders = Procedure.folder("Orders", [cancel], {
        visibility: Expr.variable("has_open_order").eq(true),
    });
    return new Agent("Support line", { prompt: "You help with orders.", procedures: [orders, refunds] });
}

describe("Agent with procedures", () => {
    it("lists a folder before its members, then what they reference, each once", () => {
        const agent = supportAgent();
        expect(agent.procedures().map((p) => p.name)).toEqual(["Orders", "Cancel order", "Escalate", "Refund policy"]);
        expect(agent.tools().map((t) => t.name)).toEqual(["get_order"]);
    });

    it("attaches the tools structured procedures call", () => {
        const config = supportAgent().toJSON({ toolIds: { get_order: "tool_1" } }) as any;
        expect(config.conversation_config.agent.prompt.tool_ids).toEqual(["tool_1"]);
        expect(config.procedures).toBeUndefined();

        const freeFormOnly = new Agent("A", {
            prompt: "p",
            procedures: [Procedure.freeForm("Notes", { trigger: "Always" }).tool(getOrder())],
        });
        const prompt = (freeFormOnly.toJSON({ toolIds: { get_order: "tool_1" } }) as any).conversation_config.agent
            .prompt;
        expect(prompt.tool_ids).toBeUndefined();
    });

    it("reports procedure problems with agent-level codes", () => {
        const member = Procedure.structured("Shared", { trigger: "Sometimes" }).tell("Hi");
        const agent = new Agent("A", {
            prompt: "p",
            procedures: [
                Procedure.structured("Empty", { trigger: "Never" }),
                Procedure.structured("Twin", { trigger: "One" }).tell("One"),
                Procedure.structured("Twin", { trigger: "Two" }).tell("Two"),
                Procedure.folder("First", [member]),
                Procedure.folder("Second", [member]),
            ],
        });
        const err = (() => {
            try {
                agent.validate();
            } catch (e) {
                return e as AgentValidationError;
            }
        })();
        expect(err).toBeInstanceOf(AgentValidationError);
        expect(err?.issues.map((i) => `${i.code} ${i.path}`).sort()).toEqual([
            "duplicate_folder_member procedures.Shared",
            "duplicate_procedure_name procedures.Twin",
            "invalid_procedure procedures.Empty",
        ]);

        const warnings: string[] = [];
        new Agent("B", { prompt: "p", procedures: [Procedure.structured("Orphan").tell("Hi")] }).validate({
            onWarning: (issue) => warnings.push(issue.code),
        });
        expect(warnings).toEqual(["uncalled_sub_procedure"]);
    });

    it("rejects a system tool in a procedure through the procedure's own check", () => {
        const agent = new Agent("A", {
            prompt: "p",
            procedures: [Procedure.structured("Bye", { trigger: "At the end" }).tool(SystemTool.endCall())],
        });
        expect(() => agent.validate()).toThrow(/invalid/i);
    });
});

describe("agents.push with procedures", () => {
    it("creates the agent, then the procedures folders first, then publishes", async () => {
        const server = new FakeServer();
        const result = await server.client().conversationalAi.agents.push(supportAgent());

        expect(server.writes()).toEqual([
            "POST /v1/convai/tools",
            "POST /v1/convai/agents/create",
            `POST ${BASE}`,
            `POST ${BASE}`,
            `POST ${BASE}`,
            `POST ${BASE}`,
            `PATCH ${BASE}/agtprc_new_3/visibility`,
            `PATCH ${BASE}/agtprc_new_4/draft`,
            `PATCH ${BASE}/agtprc_new_5/draft`,
            `PATCH ${BASE}/agtprc_new_6/draft`,
            "PATCH /v1/convai/agents/agent_new_2",
        ]);
        expect(result.procedures).toEqual({
            Orders: { id: "agtprc_new_3", action: "created" },
            "Cancel order": { id: "agtprc_new_4", action: "created" },
            Escalate: { id: "agtprc_new_5", action: "created" },
            "Refund policy": { id: "agtprc_new_6", action: "created" },
        });
        const creates = server.calls.filter((c) => c.method === "POST" && c.path === BASE).map((c) => c.body);
        expect(creates[1]).toEqual({ name: "Cancel order", type: "deterministic", folder_parent_id: "agtprc_new_3" });

        const published = server.published("agent_new_2");
        expect(JSON.parse(published["Cancel order"].content).steps[1]).toMatchObject({
            tool_id: "tool_new_1",
            on_failure: { fallback: [{ type: "sub_procedure", procedure_id: "agtprc_new_5" }] },
        });
        expect(published["Refund policy"].content).toBe(
            'Look the order up with [tool id="tool_new_1"], or run [procedure id="agtprc_new_4"].',
        );
        expect(published.Orders.visibility.expression.type).toBe("eq_operator");
        // The publish carries no procedures field, so the API publishes the drafts.
        expect(server.calls[server.calls.length - 1].body?.procedures).toBeUndefined();
    });

    it("writes nothing to procedures that didn't change, and updates one that did", async () => {
        const server = new FakeServer();
        const client = server.client();
        const { agentId } = await client.conversationalAi.agents.push(supportAgent());
        server.calls.length = 0;

        const same = await client.conversationalAi.agents.push(supportAgent(), { agentId });
        expect(server.writes()).toEqual([`PATCH /v1/convai/agents/${agentId}`]);
        expect(Object.values(same.procedures).map((p) => p.action)).toEqual(Array(4).fill("unchanged"));

        server.calls.length = 0;
        const agent = supportAgent();
        agent.procedures()[2].update({ name: "Escalate to a human" });
        const renamed = await client.conversationalAi.agents.push(agent, { agentId });
        // A rename without a project is a new procedure; the old one is still on the agent.
        expect(renamed.procedures.Escalate).toEqual({ id: "agtprc_new_5", action: "unmanaged" });
        expect(renamed.procedures["Escalate to a human"].action).toBe("created");
        expect(renamed.procedures["Cancel order"].action).toBe("updated");
    });

    it("leaves procedures that aren't in code alone, or removes them with pruneProcedures", async () => {
        const server = new FakeServer();
        const client = server.client();
        const { agentId } = await client.conversationalAi.agents.push(supportAgent());
        server.addProcedure(agentId, "agtprc_old_sub", { name: "Old sub", type: "deterministic", content: "{}" });
        server.addProcedure(agentId, "agtprc_old", {
            name: "Old",
            type: "free_form",
            content: 'Run [procedure id="agtprc_old_sub"].',
        });
        server.calls.length = 0;

        const kept = await client.conversationalAi.agents.push(supportAgent(), { agentId });
        expect(kept.procedures.Old).toEqual({ id: "agtprc_old", action: "unmanaged" });
        expect(server.writes()).toEqual([`PATCH /v1/convai/agents/${agentId}`]);

        server.calls.length = 0;
        const pruned = await client.conversationalAi.agents.push(supportAgent(), { agentId, pruneProcedures: true });
        // The referrer goes before what it references.
        expect(server.writes()).toEqual([
            `DELETE ${BASE}/agtprc_old`,
            `DELETE ${BASE}/agtprc_old_sub`,
            `PATCH /v1/convai/agents/${agentId}`,
        ]);
        expect(pruned.procedures.Old.action).toBe("removed");
        expect(Object.keys(server.published(agentId)).sort()).toEqual([
            "Cancel order",
            "Escalate",
            "Orders",
            "Refund policy",
        ]);
    });

    it("keeps an unmanaged procedure a managed one references by id, even when pruning", async () => {
        const server = new FakeServer();
        server.addAgent("agent_1", { name: "A", conversation_config: {} });
        server.addProcedure("agent_1", "agtprc_shared", { name: "Shared", type: "deterministic", content: "{}" });
        const agent = new Agent("A", {
            prompt: "p",
            procedures: [Procedure.structured("Main", { trigger: "Always" }).subProcedureById("agtprc_shared")],
        });
        const result = await server
            .client()
            .conversationalAi.agents.push(agent, { agentId: "agent_1", pruneProcedures: true });
        expect(result.procedures.Shared).toEqual({ id: "agtprc_shared", action: "unmanaged" });
        expect(server.writes().filter((w) => w.startsWith("DELETE"))).toEqual([]);
    });

    it("stops before writing when the push can't finish", async () => {
        const push = async (
            seed: (server: FakeServer) => void,
            agent: Agent,
        ): Promise<[FakeServer, AgentPushError]> => {
            const server = new FakeServer();
            server.addAgent("agent_1", { name: "A", conversation_config: {} });
            seed(server);
            const err = await server
                .client()
                .conversationalAi.agents.push(agent, { agentId: "agent_1" })
                .catch((e: unknown) => e);
            return [server, err as AgentPushError];
        };
        const main = (): Procedure => Procedure.structured("Main", { trigger: "Always" }).tell("Hi");
        const agent = (...procedures: Procedure[]): Agent => new Agent("A", { prompt: "p", procedures });

        // Someone else's unpublished changes would be published too.
        let [server, err] = await push(
            (s) =>
                s.addProcedure(
                    "agent_1",
                    "agtprc_wip",
                    { name: "WIP", type: "free_form" },
                    { draft: { content: "x" } },
                ),
            agent(main()),
        );
        expect(err).toBeInstanceOf(AgentPushError);
        expect(err.message).toMatch(/Procedure "WIP" has unpublished changes that this push would publish/);
        expect(server.writes()).toEqual([]);

        // A procedure's type can't change.
        [server, err] = await push(
            (s) => s.addProcedure("agent_1", "agtprc_main", { name: "Main", type: "free_form" }),
            agent(main()),
        );
        expect(err.message).toMatch(/type can't change/);
        expect(server.writes()).toEqual([]);

        // Nor can it move into a folder.
        [server, err] = await push(
            (s) => s.addProcedure("agent_1", "agtprc_main", { name: "Main", type: "deterministic" }),
            agent(Procedure.folder("Folder", [main()])),
        );
        expect(err.message).toMatch(/procedure_folder_changed/);
        expect(server.writes()).toEqual([]);
    });

    it("maps the API's validation errors to procedure names", async () => {
        const server = new FakeServer();
        const client = server.client();
        const { agentId, procedures } = await client.conversationalAi.agents.push(supportAgent());
        server.procedureErrors = {
            [procedures["Cancel order"].id]: [{ path: "steps[0].ask.instruction", message: "Step 1: bad" }],
        };
        const err = (await client.conversationalAi.agents
            .push(supportAgent(), { agentId, requestOptions: { maxRetries: 0 } })
            .catch((e: unknown) => e)) as AgentPushError;
        expect(err).toBeInstanceOf(AgentPushError);
        expect(err.message).toMatch(/failed validation and nothing was published/);
        expect(err.issues).toEqual([
            { procedure: "Cancel order", path: "steps[0].ask.instruction", message: "Step 1: bad" },
        ]);
    });

    it("pushes to a branch when given one", async () => {
        const server = new FakeServer();
        server.addAgent("agent_1", { name: "A", conversation_config: {} });
        server.branches.set("agent_1/agtbrch_beta", { name: "A", conversation_config: {} });
        const agent = new Agent("A", {
            prompt: "p",
            procedures: [Procedure.structured("Main", { trigger: "Always" }).tell("Hi")],
        });
        await server.client().conversationalAi.agents.push(agent, { agentId: "agent_1", branchId: "agtbrch_beta" });
        expect(Object.keys(server.published("agent_1", "agtbrch_beta"))).toEqual(["Main"]);
        expect(server.published("agent_1")).toEqual({});
    });
});

describe("a project with procedures", () => {
    it("loads them linked to each other and to the project's tools", () => {
        const project = AgentProject.fromFiles(readTree(PROJECT));
        const agent = project.agent("Support");
        expect(agent.procedures().map((p) => `${p.kind} ${p.name}`)).toEqual([
            "folder Orders",
            "structured Cancel order",
            "structured Escalate",
            "freeForm Refund policy",
        ]);
        const [orders, cancel, escalate, refunds] = agent.procedures();
        expect(orders.asFolder()?.members).toEqual([cancel]);
        expect(cancel.procedures()).toEqual([escalate]);
        expect(cancel.tools()).toEqual(project.tools());
        expect(refunds.procedures()).toEqual([cancel]);
        expect(refunds.asFreeForm()?.text).toContain('[tool id="<tool:lookup_order>"]');
        expect(project.procedureId(agent, cancel)).toBe("agtprc_cancel");
        expect(() => agent.validate()).not.toThrow();
    });

    it("gives back every file unchanged, and a push that changes nothing rewrites none", async () => {
        const tree = readTree(PROJECT);
        const project = AgentProject.fromFiles(tree);
        expect(project.toFiles()).toEqual(tree);

        // A server holding exactly what the project describes.
        const server = new FakeServer();
        const agent = project.agent("Support");
        server.addAgent("agent_support", JSON.parse(tree["agent_configs/support.json"]));
        server.addTool("tool_lookup", JSON.parse(tree["tool_configs/lookup_order.json"]), ["agent_support"]);
        const index = JSON.parse(tree["procedures.json"]).procedures as { config: string; id: string }[];
        for (const entry of index) {
            const { steps, content_file, ...config } = JSON.parse(tree[entry.config]);
            server.addProcedure("agent_support", entry.id, {
                ...config,
                ...(steps !== undefined && { content: JSON.stringify({ steps }) }),
                ...(content_file !== undefined && { content: tree[entry.config.replace(/\.json$/, ".md")] }),
            });
        }
        const result = await server.client().conversationalAi.agents.push(agent, { project });
        expect(Object.values(result.procedures).map((p) => p.action)).toEqual(Array(4).fill("unchanged"));
        expect(server.writes()).toEqual(["PATCH /v1/convai/agents/agent_support"]);
        expect(project.changedFiles).toEqual(["agents.json"]); // the version id the server reported
        const { "agents.json": _agents, ...rest } = project.toFiles();
        const { "agents.json": _before, ...before } = tree;
        expect(rest).toEqual(before);
    });

    it("reads the same project from disk, markdown files included", async () => {
        const project = await AgentProject.open(PROJECT);
        expect(project.toFiles()).toEqual(readTree(PROJECT));
        expect(project.procedures(project.agent("Support")).map((p) => p.name)).toEqual([
            "Orders",
            "Cancel order",
            "Escalate",
            "Refund policy",
        ]);
    });

    it("records a new agent's procedures in the layout, and matches them by id from then on", async () => {
        const server = new FakeServer();
        const client = server.client();
        const project = AgentProject.fromFiles({});
        const agent = supportAgent();
        await client.conversationalAi.agents.push(agent, { project });

        const files = project.toFiles();
        expect(
            Object.keys(files)
                .filter((f) => f.startsWith("procedure"))
                .sort(),
        ).toEqual([
            "procedure_configs/Support-line/Cancel-order.json",
            "procedure_configs/Support-line/Escalate.json",
            "procedure_configs/Support-line/Orders.json",
            "procedure_configs/Support-line/Refund-policy.json",
            "procedure_configs/Support-line/Refund-policy.md",
            "procedures.json",
        ]);
        expect(JSON.parse(files["procedures.json"]).procedures[1]).toEqual({
            agent: "agent_configs/Support-line.json",
            type: "deterministic",
            config: "procedure_configs/Support-line/Cancel-order.json",
            id: "agtprc_new_4",
        });
        expect(JSON.parse(files["procedure_configs/Support-line/Refund-policy.json"])).toEqual({
            content_file: "Refund-policy.md",
            name: "Refund policy",
            trigger: "When the user asks about refunds",
            type: "free_form",
        });
        expect(files["procedure_configs/Support-line/Refund-policy.md"]).toBe(
            'Look the order up with [tool id="tool_new_1"], or run [procedure id="agtprc_new_4"].',
        );
        expect(JSON.parse(files["procedure_configs/Support-line/Cancel-order.json"]).folder_parent_id).toBe(
            "agtprc_new_3",
        );

        // Reloaded from its files, a renamed procedure is still the same one.
        const reopened = AgentProject.fromFiles(files);
        const loaded = reopened.agent("Support line");
        loaded.procedures()[2].update({ name: "Escalate to a human" });
        server.calls.length = 0;
        const result = await client.conversationalAi.agents.push(loaded, { project: reopened });
        expect(result.procedures["Escalate to a human"]).toEqual({ id: "agtprc_new_5", action: "updated" });
        expect(server.writes()).toEqual([`PATCH ${BASE}/agtprc_new_5/draft`, "PATCH /v1/convai/agents/agent_new_2"]);
        expect(reopened.changedFiles).toContain("procedure_configs/Support-line/Escalate.json");
    });
});

describe("agents.pull with procedures", () => {
    it("loads the published procedures and writes the same project a push would", async () => {
        const server = new FakeServer();
        const client = server.client();
        const pushed = AgentProject.fromFiles({});
        const { agentId } = await client.conversationalAi.agents.push(supportAgent(), { project: pushed });
        // A draft that was never published isn't part of the agent yet.
        server.addProcedure(agentId, "agtprc_draft_only", { name: "Draft only", type: "free_form" });
        (server.procedures.get(`${agentId}/${MAIN_BRANCH}`)?.get("agtprc_draft_only") as any).published = undefined;
        (server.procedures.get(`${agentId}/${MAIN_BRANCH}`)?.get("agtprc_draft_only") as any).draft = {
            name: "Draft only",
            type: "free_form",
            content: "",
        };
        // A published procedure with a draft on top is pulled at its published version.
        const escalate = server.procedures.get(`${agentId}/${MAIN_BRANCH}`)?.get("agtprc_new_5") as any;
        escalate.draft = { ...escalate.published, content: '{"steps":[]}' };
        server.calls.length = 0;

        const project = AgentProject.fromFiles({});
        const agent = await client.conversationalAi.agents.pull(agentId, { project });
        expect(server.calls[0].query).toEqual({ include_procedure_generated_workflow_elements: "false" });
        expect(agent.procedures().map((p) => p.name)).toEqual(["Orders", "Cancel order", "Escalate", "Refund policy"]);
        expect(
            agent
                .procedures()[1]
                .tools()
                .map((t) => t.name),
        ).toEqual(["get_order"]);

        const procedureFiles = (files: Record<string, string>): Record<string, string> =>
            Object.fromEntries(Object.entries(files).filter(([path]) => path.startsWith("procedure")));
        expect(procedureFiles(project.toFiles())).toEqual(procedureFiles(pushed.toFiles()));
    });
});

describe("review fixes", () => {
    const main = (): Procedure => Procedure.structured("Main", { trigger: "Always" }).tell("Hi");

    it("attaches a tool a structured procedure calls by id", () => {
        const agent = new Agent("A", {
            prompt: "p",
            procedures: [Procedure.structured("Main", { trigger: "Always" }).toolById("tool_raw", "lookup")],
        });
        expect((agent.toJSON() as any).conversation_config.agent.prompt.tool_ids).toEqual(["tool_raw"]);
    });

    it("refuses to prune procedures that reference each other, before writing", async () => {
        const server = new FakeServer();
        server.addAgent("agent_1", { name: "A", conversation_config: {} });
        server.addProcedure("agent_1", "agtprc_a", {
            name: "Ping",
            type: "free_form",
            content: 'Run [procedure id="agtprc_b"].',
        });
        server.addProcedure("agent_1", "agtprc_b", {
            name: "Pong",
            type: "free_form",
            content: 'Run [procedure id="agtprc_a"].',
        });
        const err = (await server
            .client()
            .conversationalAi.agents.push(new Agent("A", { prompt: "p", procedures: [main()] }), {
                agentId: "agent_1",
                pruneProcedures: true,
            })
            .catch((e: unknown) => e)) as AgentPushError;
        expect(err).toBeInstanceOf(AgentPushError);
        expect(err.message).toMatch(/"Ping", "Pong" reference each other/);
        expect(server.writes()).toEqual([]);
    });

    it("doesn't create a tool again that only a free-form procedure uses, without a project", async () => {
        const server = new FakeServer();
        server.addAgent("agent_1", { name: "A", conversation_config: {} });
        server.branches.set("agent_1/agtbrch_beta", { name: "A", conversation_config: {} });
        const agent = (): Agent =>
            new Agent("A", {
                prompt: "p",
                procedures: [Procedure.freeForm("Notes", { trigger: "Always" }).write("Use ").tool(getOrder())],
            });
        const client = server.client().conversationalAi.agents;
        for (const branchId of [undefined, "agtbrch_beta"]) {
            const first = await client.push(agent(), { agentId: "agent_1", branchId });
            expect(first.tools.get_order.action).toBe("created");
            server.calls.length = 0;
            const second = await client.push(agent(), { agentId: "agent_1", branchId });
            expect(second.tools.get_order).toEqual({ id: first.tools.get_order.id, action: "unchanged" });
            expect(server.writes().filter((w) => w.includes("/tools"))).toEqual([]);
        }
    });

    it("records the procedures it created when a later one fails, so a retry makes no duplicates", async () => {
        const server = new FakeServer();
        const client = server.client().conversationalAi.agents;
        const project = AgentProject.fromFiles({});
        server.failOn = /^POST .*\/procedures$/;
        server.failAfter = 2;
        const err = (await client
            .push(supportAgent(), { project, requestOptions: { maxRetries: 0 } })
            .catch((e: unknown) => e)) as AgentPushError;
        expect(err).toBeInstanceOf(AgentPushError);
        expect(err.message).toMatch(/Couldn't create procedure "Escalate"/);
        expect(JSON.parse(project.toFiles()["procedures.json"]).procedures.map((p: any) => p.id)).toEqual([
            err.result.procedures.Orders.id,
        ]);

        server.failOn = undefined;
        const retried = await client.push(project.agent("Support line"), { project });
        expect(retried.procedures.Orders.id).toBe(err.result.procedures.Orders.id);
        expect(retried.procedures["Cancel order"].id).toBe(err.result.procedures["Cancel order"].id);
        expect(Object.keys(server.published(retried.agentId)).sort()).toEqual([
            "Cancel order",
            "Escalate",
            "Orders",
            "Refund policy",
        ]);
        expect(server.procedures.get(`${retried.agentId}/${MAIN_BRANCH}`)?.size).toBe(4);
    });

    it("pulls what is published: no draft-only folder, no draft visibility, no draft-only tool", async () => {
        const server = new FakeServer();
        server.addAgent("agent_1", { name: "A", conversation_config: {} });
        server.addTool("tool_1", getOrder().toJSON());
        const all = server.procedures;
        server.addProcedure("agent_1", "agtprc_folder", { name: "Old name", type: "folder" });
        server.addProcedure("agent_1", "agtprc_new_folder", { name: "Unpublished", type: "folder" });
        server.addProcedure(
            "agent_1",
            "agtprc_notes",
            { name: "Notes", type: "free_form", trigger: "Always", content: 'Use [tool id="tool_1"].' },
            {
                draft: {
                    content: 'Use [tool id="tool_gone"].',
                    visibility: { expression: { type: "boolean_literal", value: false } },
                },
            },
        );
        const stored = (id: string): any => all.get(`agent_1/${MAIN_BRANCH}`)?.get(id);
        stored("agtprc_folder").draft = { ...stored("agtprc_folder").published, name: "New name" };
        stored("agtprc_new_folder").draft = stored("agtprc_new_folder").published;
        stored("agtprc_new_folder").published = undefined;

        const agent = await server.client().conversationalAi.agents.pull("agent_1");
        expect(agent.procedures().map((p) => p.name)).toEqual(["Old name", "Notes"]);
        const notes = agent.procedures()[1];
        expect(notes.visibility).toBeUndefined();
        expect(notes.tools().map((t) => t.name)).toEqual(["get_order"]);
        expect(server.calls.some((c) => c.path.endsWith("/tools/tool_gone"))).toBe(false);
    });

    it("records a pulled branch's procedures under the branch, whatever the branch's agent is named", async () => {
        const config = (name: string): string =>
            JSON.stringify({ name, conversation_config: {}, platform_settings: {}, tags: [] });
        const project = AgentProject.fromFiles({
            "agents.json": JSON.stringify({
                agents: [
                    {
                        config: "agent_configs/support.json",
                        id: "agent_1",
                        branches: { beta: { branch_id: "agtbrch_beta", config: "agent_configs/support.beta.json" } },
                    },
                ],
            }),
            "agent_configs/support.json": config("Support"),
            "agent_configs/support.beta.json": config("Support"),
        });
        const server = new FakeServer();
        server.addAgent("agent_1", JSON.parse(config("Support")));
        server.branches.set("agent_1/agtbrch_beta", JSON.parse(config("Support beta")));
        server.addProcedure(
            "agent_1",
            "agtprc_1",
            { name: "Main", type: "free_form", trigger: "Always", content: "Hi" },
            { branchId: "agtbrch_beta" },
        );

        await server.client().conversationalAi.agents.pull("agent_1", { project, branchId: "agtbrch_beta" });
        expect(JSON.parse(project.toFiles()["procedures.json"]).procedures).toEqual([
            {
                agent: "agent_configs/support.beta.json",
                type: "free_form",
                config: "procedure_configs/support.beta/Main.json",
                id: "agtprc_1",
            },
        ]);
    });

    it("keeps the folder a new procedure was loaded into when pruning", async () => {
        const server = new FakeServer();
        server.addAgent("agent_1", { name: "A", conversation_config: {} });
        server.addProcedure("agent_1", "agtprc_folder", { name: "Billing", type: "folder" });
        const member = Procedure.fromJSON({
            name: "Member",
            type: "deterministic",
            trigger: "Always",
            steps: [{ type: "tell", instruction: "Hi" }],
            folder_parent_id: "agtprc_folder",
        });
        const result = await server
            .client()
            .conversationalAi.agents.push(new Agent("A", { prompt: "p", procedures: [member] }), {
                agentId: "agent_1",
                pruneProcedures: true,
            });
        expect(result.procedures.Billing).toEqual({ id: "agtprc_folder", action: "unmanaged" });
        expect(result.procedures.Member.action).toBe("created");
        expect(server.writes().filter((w) => w.startsWith("DELETE"))).toEqual([]);
    });

    it("reports two different tools with one name, wherever procedures use them", () => {
        const agent = new Agent("A", {
            prompt: "p",
            procedures: [
                Procedure.structured("Main", { trigger: "Always" })
                    .tool(getOrder(), { onFailure: (h) => h.tell("Sorry.") })
                    .tool(getOrder(), { onFailure: (h) => h.tell("Sorry.") }),
            ],
        });
        expect(() => agent.validate()).toThrow(/Two different tools are named "get_order"/);
    });

    it("never gives a new procedure the file name of another one's markdown", () => {
        const tree = readTree(PROJECT);
        const config = "procedure_configs/support/Refund-policy.json";
        tree["procedure_configs/support/Notes.md"] = tree["procedure_configs/support/Refund-policy.md"];
        delete tree["procedure_configs/support/Refund-policy.md"];
        tree[config] = tree[config].replace("Refund-policy.md", "Notes.md");
        const project = AgentProject.fromFiles(tree);
        const notes = Procedure.freeForm("Notes", { trigger: "Always" }).write("Mine.");
        project._recordProcedures(
            project.agent("Support"),
            undefined,
            [{ procedure: notes, id: "agtprc_notes", config: notes.toJSON() }],
            { keepOthers: true },
        );

        const files = project.toFiles();
        expect(files["procedure_configs/support/Notes.md"]).toBe(tree["procedure_configs/support/Notes.md"]);
        expect(files["procedure_configs/support/Notes-1.md"]).toBe("Mine.");
        expect(JSON.parse(files["procedure_configs/support/Notes-1.json"]).content_file).toBe("Notes-1.md");
    });
});
