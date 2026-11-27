# Before this goes public (open decisions)

1. **Panel version.** The skill refers to `crible_status` and licence refusals (`CRIBLE_LICENSE_REQUIRED`). Those exist only in a Crible panel build that contains the Hub experiment gate (branch `experiment/crible-hub` of the private repository, not released). Release that panel first, or remove those lines from `plugins/crible/skills/crible-ae/SKILL.md`.
2. **What is public.** A public plugin repository shows the whole skill and its references (ported panel rules). Decide what stays public and what Crible serves only to licensed users.
3. **Licence file.** Add the licence you want for this repository (the plugin manifest has no `license` yet).
4. **Repository and owner.** Create the public GitHub repository, then set `repository` in `plugins/crible/.claude-plugin/plugin.json`.
5. **Directory submission** (optional): https://claude.ai/directory/manage, "Plugin bundle". Needs a paid Claude plan, a public repository and `claude plugin validate --strict`; the portal applies extra rules and a person reviews new listings. The pre-submission checklist has not been read yet.
6. **Claude Desktop chat.** Not verified whether plugins in the regular chat can run a local MCP server; Claude Code does.
