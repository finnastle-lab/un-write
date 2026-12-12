# v4 regression benchmark

Status: starter benchmark, not a certified quality metric. Do not treat individual expected flags as evidence of AI authorship.

| ID | Text / situation | Expected property |
| --- | --- | --- |
| B01 | Empty string | No matches; score zero |
| B02 | Short phrase | Insufficient words returns zero score |
| B03 | `The dog slept by the door.` | Ordinary prose is not automatically a phrase tell |
| B04 | `In conclusion, the evidence is limited.` | Summarising phrase detected |
| B05 | `In today's digital landscape, the shop changed.` | Vendor opener detected |
| B06 | `What matters here is accuracy.` | Pseudo-cleft noted |
| B07 | `https://example.org/in-conclusion` | URL exclusion wins |
| B08 | Inline code containing `in conclusion` | Inline code exclusion wins |
| B09 | Fenced code containing `in conclusion` | Code fence exclusion wins |
| B10 | Case-varied `Leverage` | Case preserved in safe swap |
| B11 | No replacement available | Remains flag-only |
| B12 | Deliberate repetition or quotation | Review needed; avoid automatic replacement |
| B13 | Protected named entity/citation | Must remain byte-for-byte intact (v4 future gate) |
| B14 | Rewriter returns no change | Must be valid (v4 future gate) |
| B15 | User rejects proposal | Original text remains intact (v4 future gate) |
| B16 | Model request declined/fails | Original text remains intact (v4 future gate) |

**Protocol.** Pin the base commit, record exact inputs and expected properties, evaluate false positives as seriously as true positives, and preserve a manual editorial review set. Target ~80 varied cases across human writing, generic AI conventions, quoted material, AU English, factual copy, sensitive nuance, poetry, deliberate cadence and long-form prose. Numerical accuracy must not be reported without a labelled, independent dataset.
