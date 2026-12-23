import {
    Expr,
    Override,
    Procedure,
    type ProcedureIssue,
    ProcedureValidationError,
    Ref,
    Tool,
} from "../../../../src/wrapper";

const getOrder = Tool.client("get_order", "Look up an order");
const cancelOrder = Tool.client("cancel_order", "Cancel an order");

function issuesOf(run: () => unknown): ProcedureIssue[] {
    try {
        run();
    } catch (err) {
        if (err instanceof ProcedureValidationError) {
            return err.issues;
        }
        throw err;
    }
    return [];
}

describe("Procedure", () => {
    it("builds the update-draft request with compact, sorted content", () => {
        const procedure = Procedure.structured("Greet", { trigger: "When the call starts" })
            .say("Hello.")
            .tool(getOrder, { onFailure: (h) => h.tell("Apologize.").retry(2) });

        expect(procedure.build({ toolIds: { get_order: "tool_1" } })).toEqual({
            name: "Greet",
            type: "deterministic",
            trigger: "When the call starts",
            content:
                '{"steps":[{"message":"Hello.","type":"say"},{"on_failure":{"branches":[],"fallback":[{"instruction":"Apologize.","type":"tell"},{"max_retries":2,"type":"retry"}]},"tool_id":"tool_1","tool_name":"get_order","type":"tool_call"}]}',
        });
    });

    it("reports tools and procedures once, in first-use order", () => {
        const escalate = Procedure.structured("Escalate").tell("Connect the caller.");
        const procedure = Procedure.structured("Cancel")
            .tool(cancelOrder, { onFailure: (h) => h.subProcedure(escalate) })
            .when("The order is unknown", (arm) => arm.tool(getOrder).tool(cancelOrder))
            .subProcedure(escalate);

        expect(procedure.tools()).toEqual([cancelOrder, getOrder]);
        expect(procedure.procedures()).toEqual([escalate]);
    });

    it("forgets a tool whose only step was removed", () => {
        const procedure = Procedure.structured("Cancel").tool(getOrder).tell("Done.").removeStep(0);
        expect(procedure.tools()).toEqual([]);
    });

    it("keeps references as placeholders until ids are given", () => {
        const procedure = Procedure.structured("Cancel").tool(getOrder, { onFailure: (h) => h.tell("Sorry.") });
        expect(procedure.steps[0].tool_id).toBe("<tool:get_order>");
        expect(issuesOf(() => procedure.toJSON()).map((issue) => issue.code)).toEqual(["unresolved_tool"]);
        expect(() => procedure.validate()).not.toThrow();
    });

    it("gives paths in the API's form", () => {
        const procedure = Procedure.structured("Bad")
            .tell("Ok.")
            .tool(getOrder, { onFailure: (h) => h.tell("") })
            .when("Yes", (arm) => arm.say("Fine.").ask(""));

        expect(issuesOf(() => procedure.validate()).map((issue) => issue.path)).toEqual([
            "steps[1].tool_call.on_failure.fallback[0].tell.instruction",
            "steps[2].branch.branches[0].steps[1].ask.instruction",
        ]);
    });

    it("passes warnings to onWarning without throwing", () => {
        const warnings: ProcedureIssue[] = [];
        Procedure.structured("Cancel")
            .tool(getOrder)
            .validate({ onWarning: (issue) => warnings.push(issue) });

        expect(warnings.map((issue) => [issue.code, issue.path])).toEqual([
            ["missing_tool_failure_handler", "steps[0].tool_call"],
        ]);
    });

    it("rejects content over 50,000 characters", () => {
        const long = "x".repeat(50_001);
        expect(issuesOf(() => Procedure.freeForm("Long").content(long).validate()).map((i) => i.code)).toEqual([
            "content_too_long",
        ]);
        expect(issuesOf(() => Procedure.structured("Long").tell(long).validate()).map((i) => i.code)).toEqual([
            "content_too_long",
        ]);
    });

    it("rejects a name over 200 characters", () => {
        const procedure = Procedure.freeForm("n".repeat(201)).content("Text.");
        expect(issuesOf(() => procedure.validate()).map((issue) => issue.code)).toEqual(["missing_name"]);
    });

    it("reports an invalid referenced tool", () => {
        const broken = Tool.webhook("broken", "No URL");
        const procedure = Procedure.structured("Use").tool(broken, { onFailure: (h) => h.tell("Sorry.") });
        expect(issuesOf(() => procedure.validate()).map((issue) => issue.code)).toEqual(["invalid_tool"]);
    });

    it("exposes kind, casts and visibility", () => {
        const visibility = Expr.variable("tier").eq("gold");
        const structured = Procedure.structured("A", { visibility }).tell("x");
        const folder = Procedure.folder("F", [structured]);

        expect(structured.kind).toBe("structured");
        expect(structured.asStructured()).toBe(structured);
        expect(structured.asFreeForm()).toBeUndefined();
        expect(folder.asFolder()?.members).toEqual([structured]);
        expect(structured.visibility?.toModel()).toEqual(visibility.toModel());
        expect(structured.update({ visibility: null }).visibility).toBeUndefined();
        expect(Procedure.fromJSON({ name: "X", type: "scripted" }).kind).toBe("other");
    });

    it("writes a member's folder id from the id map", () => {
        const member = Procedure.freeForm("Refunds").content("Help.");
        Procedure.folder("Billing", [member]);

        expect(member.toJSON({ procedureIds: { Billing: "agtprc_f" } }).folder_parent_id).toBe("agtprc_f");
        expect(issuesOf(() => member.toJSON()).map((issue) => issue.code)).toEqual(["unresolved_procedure"]);
    });

    it("resolves references in a free-form trigger and body", () => {
        const escalate = Procedure.structured("Escalate").tell("Connect the caller.");
        const procedure = Procedure.freeForm("Refunds", { trigger: `After ${Ref.toolId("tool_x")} fails` })
            .write("Use ")
            .tool(getOrder)
            .write(", then ")
            .procedure(escalate)
            .write(".");

        expect(procedure.text).toBe('Use [tool id="<tool:get_order>"], then [procedure id="<procedure:#1>"].');
        expect(procedure.tools()).toEqual([getOrder]);
        expect(procedure.procedures()).toEqual([escalate]);
        expect(
            procedure.build({ toolIds: { get_order: "tool_1" }, procedureIds: { Escalate: "agtprc_1" } }).content,
        ).toBe('Use [tool id="tool_1"], then [procedure id="agtprc_1"].');
    });

    it("loads a free-form response, turning known ids into objects", () => {
        const loaded = Procedure.fromJSON(
            {
                procedure_id: "agtprc_9",
                name: "Refunds",
                type: "free_form",
                content: 'Use [tool id="tool_1"] or [tool id="tool_2"].',
            },
            { toolsById: { tool_1: getOrder } },
        );

        expect(loaded.tools()).toEqual([getOrder]);
        expect(loaded.toJSON({ toolIds: { get_order: "tool_new" } })).toEqual({
            content: 'Use [tool id="tool_new"] or [tool id="tool_2"].',
            name: "Refunds",
            trigger: "",
            type: "free_form",
        });
    });

    it("round-trips through toJSONString and fromJSON", () => {
        const procedure = Procedure.structured("Cancel", { trigger: "When asked" })
            .ask("Ask for the order ID.")
            .toolById("tool_1", "get_order", {
                schemaOverrides: { "request_body.id": Override.variable("order_id") },
                onFailure: (h) => h.say("Sorry.").endCall(),
            })
            .when(Expr.variable("status").eq("shipped"), (arm) => arm.tell("Explain."))
            .otherwise((arm) => arm.tell("Cancel it."));
        const json = procedure.toJSONString();

        expect(Procedure.fromJSON(json).toJSONString()).toBe(json);
        expect(JSON.parse(JSON.stringify(procedure))).toEqual(JSON.parse(json));
    });
});

describe("references to other procedures", () => {
    it("resolves a procedure whose name has quotes and brackets in it", () => {
        const quoted = Procedure.structured('Say "hi" <now>').tell("Hi");
        const text = Procedure.freeForm("Notes").write("Run ").procedure(quoted).write(".");
        const steps = Procedure.structured("Main").subProcedure(quoted);
        const ids = { procedureIds: { 'Say "hi" <now>': "agtprc_1" } };

        expect(text.build(ids).content).toBe('Run [procedure id="agtprc_1"].');
        expect(JSON.parse(steps.build(ids).content as string).steps[0].procedure_id).toBe("agtprc_1");
    });

    it("keeps two procedures apart when one takes the name the other had", () => {
        const first = Procedure.structured("B").tell("One");
        const main = Procedure.structured("Main").subProcedure(first);
        first.update({ name: "C" });
        const second = Procedure.structured("B").tell("Two");
        main.subProcedure(second);

        expect(main.procedures()).toEqual([first, second]);
        const content = main.build({ procedureIds: { C: "agtprc_first", B: "agtprc_second" } }).content as string;
        expect(JSON.parse(content).steps.map((step: { procedure_id: string }) => step.procedure_id)).toEqual([
            "agtprc_first",
            "agtprc_second",
        ]);
    });

    it("reports a bad reference only while the reference is there", () => {
        const loop = Procedure.structured("Loop").tell("Hi");
        loop.subProcedure(loop);
        expect(issuesOf(() => loop.validate()).map((issue) => issue.code)).toEqual(["self_reference"]);
        loop.removeStep(1);
        expect(() => loop.validate()).not.toThrow();

        const notes = Procedure.freeForm("Notes").write("See ").procedure(Procedure.folder("Orders"));
        expect(issuesOf(() => notes.validate()).map((issue) => issue.code)).toEqual(["folder_has_content"]);
        notes.content("Nothing to see.");
        expect(() => notes.validate()).not.toThrow();
    });
});

describe("references to tools", () => {
    it("keeps two tools with the same name as two references", () => {
        const twin = Tool.client("get_order", "Another tool with the same name");
        const procedure = Procedure.structured("Main")
            .tool(getOrder, { onFailure: (h) => h.tell("Sorry.") })
            .tool(twin, { onFailure: (h) => h.tell("Sorry.") })
            .tool(getOrder, { onFailure: (h) => h.tell("Sorry.") });
        expect(procedure.steps.map((step) => step.tool_id)).toEqual([
            "<tool:get_order>",
            "<tool:get_order#2>",
            "<tool:get_order>",
        ]);
        expect(procedure.tools()).toEqual([getOrder, twin]);

        const notes = Procedure.freeForm("Notes").tool(getOrder).write(" or ").tool(twin);
        expect(notes.tools()).toEqual([getOrder, twin]);
    });

    it("leaves an override's constant alone, even when it looks like a step", () => {
        const payload = { type: "tool_call", tool_id: "tool_other", procedure_id: "agtprc_other" };
        const procedure = Procedure.structured("Main").tool(getOrder, {
            schemaOverrides: { "request_body.payload": Override.constant(payload) },
            onFailure: (h) => h.tell("Sorry."),
        });
        const config = procedure.toJSON({ toolIds: { get_order: "tool_1" } }) as any;
        expect(config.steps[0].tool_id).toBe("tool_1");
        expect(config.steps[0].schema_overrides["request_body.payload"].constant_value).toEqual(payload);

        const loaded = Procedure.fromJSON(config, { toolsById: { tool_1: getOrder, tool_other: cancelOrder } });
        expect(loaded.tools()).toEqual([getOrder]);
        expect(loaded.toJSON({ toolIds: { get_order: "tool_1" } })).toEqual(config);
    });
});

describe("loading a client response", () => {
    it("reads the SDK model the client returns, folder included, and keeps its metadata out of the config", () => {
        const loaded = Procedure.fromJSON({
            procedureId: "agtprc_1",
            versionId: "prcver_1",
            name: "Member",
            type: "deterministic",
            trigger: "Always",
            content: '{"steps":[{"type":"tell","instruction":"Hi"}]}',
            folderParentId: "agtprc_folder",
        });
        expect(loaded.toJSON()).toEqual({
            folder_parent_id: "agtprc_folder",
            name: "Member",
            steps: [{ instruction: "Hi", type: "tell" }],
            trigger: "Always",
            type: "deterministic",
        });
    });
});
