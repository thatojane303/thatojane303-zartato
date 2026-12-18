# Grant-readiness roadmap

This roadmap contains implementation milestones, not representations of completed work.

## Phase 1: Public testnet product

1. Deploy and independently verify the existing contract on Base Sepolia.
2. Publish a stable public demo at a permanent HTTPS URL.
3. Replace wallet-mainnet assumptions with testnet-safe behavior.
4. Update `deployments/base-sepolia.json` only after verifying the transaction and contract source.

**Exit evidence:** public URL, chain ID, contract address, BaseScan transaction, source verification, and deployment checklist.

## Phase 2: Attribution and real data

1. Register a Base Builder Code and integrate attribution in the documented transaction flow.
2. Replace mock or randomized values with a sourced, timestamped, documented potato-market feed.
3. Publish source methodology and stale-data behavior.

**Exit evidence:** attributed test transaction, source terms, update evidence, and public interface timestamps.

## Phase 3: Measured pilot

Use [PILOT_PROTOCOL.md](PILOT_PROTOCOL.md) before recruitment and [PILOT_RESULTS_TEMPLATE.md](PILOT_RESULTS_TEMPLATE.md) for aggregate reporting.

1. Recruit a small Gauteng participant group.
2. Record participant consent and the study methodology.
3. Measure successful sessions, repeat use, transactions, wallet errors, and participant feedback.
4. Publish aggregate results only and retain raw personal data locally or delete it according to the stated policy.

**Exit evidence:** pilot protocol, aggregate metrics, date range, participant count, and reproducible survey or session summary.

## Phase 4: Mainnet gate

1. Complete an independent security review and remediate findings.
2. Document deployer, owner, multisig, and initial-supply controls.
3. Decide whether distribution contracts or liquidity are necessary.
4. Recheck Base grant terms and the live application form.

**Exit evidence:** review report, remediation record, ownership plan, live grant terms, and exact requested spend.

Do not claim grant eligibility, user adoption, market backing, liquidity, vesting, audits, or public deployment until each claim has independent evidence.
