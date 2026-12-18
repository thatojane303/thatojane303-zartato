# ZarTATO measured pilot protocol

**Status:** protocol only. No pilot, participant count, usage metrics, or consent records have been collected.

This protocol is for a small, educational Gauteng pilot. It does not authorize token sales, rewards, investment claims, or onchain activity.

## Purpose

Measure whether participants can understand the ZarTATO educational demo, complete a learning session, and report wallet errors or usability problems. ZRT has no commodity backing, yield, redemption, or guaranteed value.

## Prerequisites

Before recruitment:

- Publish a stable HTTPS demo URL.
- Deploy and verify any onchain contract used in the study.
- Clearly separate testnet value from real assets.
- Provide a plain-language consent form.
- Provide a withdrawal and data-deletion process.
- Configure analytics to minimize personal data.
- Assign an owner for incident response and data retention.

Do not recruit or run the pilot until all prerequisites are independently verifiable.

## Consent

Unless a separately reviewed minor-participant protocol is approved, recruit adults only. Any later inclusion of minors requires guardian consent, participant assent, age-appropriate information, and appropriate oversight.

Each participant must receive:

- The purpose and duration of the study.
- Whether a wallet or transaction is required.
- Known risks and the use of testnet assets.
- What is collected, why it is collected, and how long it is retained.
- A notice that participation is voluntary and that withdrawal will not reduce access to services.
- A clear consent choice and a copy of the consent record.

Do not collect wallet addresses, names, or transaction identifiers as required survey fields. Store any necessary identifiers in an access-controlled local record, not in the public repository.

## Method

1. Recruit a small, explicitly defined participant group.
2. Explain that ZarTATO is an educational pre-launch experiment.
3. Ask each participant to complete one guided learning session.
4. Offer a repeat session after a defined interval.
5. Record successful sessions, repeat use, wallet errors, transaction attempts, and qualitative feedback.
6. Aggregate results before publication.
7. Delete or retain raw records according to the stated policy and any applicable requirements.

Example session tasks:

- Open the public demo.
- Identify ZRT as a fixed-supply educational token.
- Complete only the non-financial learning steps.
- Report any data-source, wallet, or network confusion.

No participant should be asked to purchase ZRT or fund a wallet for the pilot.

## Minimum metrics

Record the following in aggregate:

| Metric | Definition |
| --- | --- |
| Eligible participants | Participants who received the consent and study instructions |
| Consented participants | Participants who explicitly agreed to the study |
| Started sessions | Consented participants who began the guided session |
| Successful sessions | Sessions that completed the defined learning tasks |
| Repeat sessions | Participants who completed a second session |
| Wallet errors | Validated wallet or network errors encountered during the study |
| Transaction attempts | Testnet transactions initiated, if transactions are part of the approved pilot |
| Feedback responses | Participants who submitted the optional survey |

Report denominators, date range, and exclusion reasons. Do not report averages or percentages without both the numerator and denominator.

## Publication rules

Before publishing results:

- Remove names, wallet addresses, contact details, and other direct identifiers.
- Suppress very small cells that could disclose participant identity.
- State the exact dates and participant count.
- Distinguish consented participants from successful sessions.
- Link raw supporting evidence only when it contains no personal data.
- Mark missing evidence as missing rather than estimating or extrapolating.
- State whether the pilot influenced any claim about grant eligibility.

Use [PILOT_RESULTS_TEMPLATE.md](PILOT_RESULTS_TEMPLATE.md) for the reported summary.
