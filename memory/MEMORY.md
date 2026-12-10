# Memory Index

Agent memory for this repo, kept in the repo so it works on any machine. Read it at session
start and open a file when its line looks relevant. To add one: `memory/<type>_<slug>.md` with
frontmatter (`name`, `description`, `metadata.type`), one fact per file, then one line here.
Update or delete a stale file instead of adding a second.

- [Banner-only form errors](project_form_errors_banner_only.md): by design; no one-form-at-a-time `aria-invalid` wiring.
- [Measure platform API edge cases](feedback_measure_dont_assume_api_behavior.md): before trusting a security check built on them.
- [Upsert payloads](feedback_upsert_create_update_payload_divergence.md): write create and update separately.
- [No live third-party keys in CI](feedback_ci_env_parity_for_new_test_types.md): test the degraded path.
- [Check local state first](feedback_stale_local_state_before_test_run.md): a stale dev server or dead Postgres looks like a code bug.
- [Third-party API shapes](feedback_third_party_api_shapes.md): never write them from memory.
- [Verify plan claims](feedback_verify_plan_assumptions_before_approval.md): try to falsify them before asking for approval.
- [Stacked PR recovery](feedback_stacked_pr_squash_merge_recovery.md): squash-merging a base PR closes the one on top.
- [Opus subagents with large skills](feedback_opus_skill_subagents_stall.md): can stall; ask them to work incrementally.
