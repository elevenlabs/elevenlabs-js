import { afterAll, describe, expect, it } from "@jest/globals";
import {
    Agent,
    AgentProject,
    type AgentPushError,
    ElevenLabsClient,
    Expr,
    Procedure,
    Schema,
    Tool,
} from "../../../../src";

/**
 * Procedures against the real API. Needs ELEVENLABS_API_KEY and is skipped without it:
 *
 *     ELEVENLABS_API_KEY=... npx jest --selectProjects unit --testPathPattern "procedures.live"
 *
 * It creates one scratch agent, one tool and their procedures, and deletes them at the end.
 */
const live = process.env.ELEVENLABS_API_KEY ? describe : describe.skip;
const STAMP = Date.now().toString(36);

const getOrder = () =>
    Tool.webhook(`aac_live_get_order_${STAMP}`, "Look up an order by its number")
        .get("https://api.example.com/orders/{order_id}")
        .pathParam("order_id", Schema.string().describe("The order number"));

/** One of each kind, a sub-procedure in a failure handler, a branch with no `otherwise`, and an arm with an ask. */
function scratchAgent(): Agent {
    const tool = getOrder();
    const escalate = Procedure.structured("Escalate").tell("Say you are passing the case to a colleague.");
    const cancel = Procedure.structured("Cancel order", { trigger: "When the user asks to cancel an order" })
        .ask("Ask the user for their order ID.")
        .tool(tool, {
            instruction: "Look up the order.",
            onFailure: (h) => h.tell("Apologize.").subProcedure(escalate),
        })
        .when("The order has shipped", (arm) =>
            arm.tell("Explain that shipped orders must be returned first.").ask("Ask if they want a return label."),
        )
        .say("Thank you. Goodbye.")
        .endCall();
    const refunds = Procedure.freeForm("Refund policy", { trigger: "When the user asks about refunds" })
        .write("Look the order up with ")
        .tool(tool)
        .write(", or run ")
        .procedure(cancel)
        .write(".");
    const orders = Procedure.folder("Orders", [cancel], { visibility: Expr.variable("has_open_order").eq(true) });
    return new Agent(`aac-live-procedures-${STAMP}`, {
        prompt: "You help customers with their orders.",
        procedures: [orders, refunds],
    });
}

const procedureFiles = (project: AgentProject): Record<string, string> =>
    Object.fromEntries(Object.entries(project.toFiles()).filter(([path]) => path.startsWith("procedure")));

live("procedures against the live API", () => {
    // describe.skip still runs this body, and the client throws without a key.
    const client = process.env.ELEVENLABS_API_KEY ? new ElevenLabsClient() : (undefined as never);
    const project = AgentProject.fromFiles({});
    let agentId: string | undefined;
    const toolIds: string[] = [];

    afterAll(async () => {
        if (agentId !== undefined) {
            await client.conversationalAi.agents.delete(agentId);
            await expect(client.conversationalAi.agents.get(agentId)).rejects.toMatchObject({ statusCode: 404 });
        }
        for (const id of toolIds) {
            await client.conversationalAi.tools.delete(id);
            await expect(client.conversationalAi.tools.get(id)).rejects.toMatchObject({ statusCode: 404 });
        }
    }, 120_000);

    it("creates and publishes a new agent's procedures", async () => {
        const result = await client.conversationalAi.agents
            .push(scratchAgent(), { project })
            .catch((err: AgentPushError) => {
                agentId = err.result?.agentId;
                toolIds.push(...Object.values(err.result?.tools ?? {}).map((t) => t.id));
                console.error(err.message, JSON.stringify(err.issues), JSON.stringify((err.cause as any)?.body));
                throw err;
            });
        agentId = result.agentId;
        toolIds.push(...Object.values(result.tools).map((t) => t.id));
        expect(Object.values(result.procedures).map((p) => p.action)).toEqual(Array(4).fill("created"));

        const listed = await client.conversationalAi.agents.procedures.list(
            agentId,
            (await client.conversationalAi.agents.get(agentId)).mainBranchId as string,
        );
        expect(listed.procedures.map((p) => p.hasDraft)).toEqual(Array(4).fill(false));
    }, 120_000);

    it("writes nothing to procedures or tools when pushed again unchanged", async () => {
        const again = await client.conversationalAi.agents.push(scratchAgent(), { project });
        console.info("second push", JSON.stringify(again));
        expect(Object.values(again.tools).map((t) => t.action)).toEqual(["unchanged"]);
        expect(Object.values(again.procedures).map((p) => p.action)).toEqual(Array(4).fill("unchanged"));
    }, 120_000);

    it("pulls the same project files a push wrote", async () => {
        const pulled = AgentProject.fromFiles({});
        const agent = await client.conversationalAi.agents.pull(agentId as string, { project: pulled });
        expect(agent.procedures().map((p) => p.name)).toEqual(["Orders", "Cancel order", "Escalate", "Refund policy"]);
        expect(procedureFiles(pulled)).toEqual(procedureFiles(project));
        // The API always returns a workflow; without the generated elements it holds the start node only.
        const workflow = JSON.parse(pulled.toFiles()[`agent_configs/aac-live-procedures-${STAMP}.json`]).workflow;
        expect(Object.keys(workflow?.nodes ?? {})).toEqual(["start_node"]);
        expect(workflow?.edges ?? {}).toEqual({});
    }, 120_000);

    it("reports the API's paths for errors inside an arm and a failure handler", async () => {
        const id = agentId as string;
        const branch = (await client.conversationalAi.agents.get(id)).mainBranchId as string;
        const cancelId = project.procedureId(
            project.agent(`aac-live-procedures-${STAMP}`),
            scratchAgent().procedures()[1],
        );
        const draft = await client.conversationalAi.agents.procedures.drafts.get(id, branch, cancelId as string);
        const content = JSON.parse(draft.content);
        content.steps[1].on_failure.fallback[0] = { type: "tell" };
        content.steps[2].branches[0].steps[1] = { type: "ask" };
        await client.conversationalAi.agents.procedures.drafts.update(id, branch, cancelId as string, {
            name: draft.name,
            type: "deterministic",
            trigger: draft.trigger,
            content: JSON.stringify(content),
        });
        const err = await client.conversationalAi.agents.update(id, {}).catch((e: unknown) => e);
        const paths = Object.values((err as any)?.body?.detail?.data?.errors ?? {})
            .flat()
            .map((e: any) => e.path)
            .sort();
        console.info("nested error paths", JSON.stringify((err as any)?.body));
        expect(paths).toEqual([
            "steps[1].tool_call.on_failure.fallback[0].tell.instruction",
            "steps[2].branch.branches[0].steps[1].ask.instruction",
        ]);
        await client.conversationalAi.agents.procedures.drafts.delete(id, branch, cancelId as string);
    }, 120_000);
});
