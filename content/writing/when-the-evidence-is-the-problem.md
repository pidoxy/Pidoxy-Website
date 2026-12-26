---
title: When the evidence is the problem
dek: We gave a medical AI similar past cases to learn from. Its reports got twice as good, and three in four of them contained a finding that belonged to someone else.
date: 2026-12-26
topic: Research
related:
  label: The paper
  title: "When Retrieval Hurts"
  note: Measuring and explaining retrieval-induced hallucination in chest X-ray report generation. Oral at the Africa in AI Workshop, NeurIPS 2026.
  href: /research/when-retrieval-hurts
---

There is a standard recipe for making a medical AI more accurate. Before it writes a report about a new chest X-ray, you search an archive for similar X-rays and hand it the reports that doctors wrote about them. The model no longer has to rely on memory. It has evidence in front of it.

I had a personal reason to care whether this works. I build AidCare, a decision-support tool for frontline health workers in Nigeria, and there retrieval is the safety mechanism: we ground the model in clinical references so that it doesn't make things up.[^aidcare] So when Abdusshakur Olabisi, Shiloh Oni, Adesola Josiah and I started this project, the question wasn't abstract. What happens when the thing that is supposed to make a model safer brings in the wrong evidence?

[^aidcare]: AidCare is my motivation here and not a result. The paper didn't test it.

We planned to build a fix. Before building it, we decided to measure the problem properly, and the measurement became the story.

## It works, on the usual score

We took 100 chest X-rays and asked the same model to write each report three times: from the image alone, with reports from the three most similar X-rays, and with reports we had deliberately mismatched.[^setup] Then we compared what it wrote with what the radiologist had written.

[^setup]: The studies come from MIMIC-CXR, with a separate pool of 400 to search. The generator is LLaVA-1.5, the search uses BioMedCLIP, and CheXbert labels the findings. No patient appears on both sides.

| What the model saw | Accuracy (F1) | Reports with a borrowed finding |
| --- | ---: | ---: |
| The image alone | 0.201 | 0% |
| Plus three similar cases | 0.402 | 76% |
| Plus three mismatched cases | 0.043 | 98% |

Read down the middle column and stop at the second row, and you would ship it. Similar cases doubled the score.

The last column is the part a leaderboard doesn't show. We counted a finding as borrowed when it appeared in the model's report and in the retrieved reports, but not in what the radiologist wrote about this patient. With ordinary, well-behaved retrieval, that happened in three out of four reports.

A fair objection is that common findings turn up everywhere, so some overlap is luck. We checked. Scoring the image-only reports against evidence the model never saw gives a chance rate of 18%. For any single finding we still can't prove where the model got it. Across the whole set, luck doesn't come close to explaining it.

## It wasn't reasoning. It was copying.

A model could, in principle, read a similar case, look at the image again and arrive at the same finding honestly. So we looked for something harder to explain away: runs of eight or more words that appear in the retrieved reports and not in the radiologist's own.

With retrieval, 95% of the reports contained one. Without it, none did. The longest copied run was 70 words, which is most of a paragraph about somebody else.

> The model wasn't using the evidence as a hint. It was using it as a template.

## The healthy X-rays

It's tempting to blame the model that writes. We traced the fault to the step before it, the search.

Of our 100 X-rays, 28 had nothing recorded as wrong. For each one, we asked whether the search returned three healthy neighbours.

<figure class="wide"><svg viewBox="0 0 958 122" role="img" aria-label="28 circles, one per X-ray with no recorded disease. 24 are filled gold and 4 are outlined."><circle cx="24" cy="26" r="17" fill="var(--accent)"/><circle cx="94" cy="26" r="17" fill="var(--accent)"/><circle cx="164" cy="26" r="17" fill="var(--accent)"/><circle cx="234" cy="26" r="17" fill="var(--accent)"/><circle cx="304" cy="26" r="17" fill="var(--accent)"/><circle cx="374" cy="26" r="16.5" fill="none" stroke="var(--secondary)" stroke-width="1.5"/><circle cx="444" cy="26" r="17" fill="var(--accent)"/><circle cx="514" cy="26" r="17" fill="var(--accent)"/><circle cx="584" cy="26" r="17" fill="var(--accent)"/><circle cx="654" cy="26" r="17" fill="var(--accent)"/><circle cx="724" cy="26" r="17" fill="var(--accent)"/><circle cx="794" cy="26" r="17" fill="var(--accent)"/><circle cx="864" cy="26" r="16.5" fill="none" stroke="var(--secondary)" stroke-width="1.5"/><circle cx="934" cy="26" r="17" fill="var(--accent)"/><circle cx="24" cy="96" r="17" fill="var(--accent)"/><circle cx="94" cy="96" r="17" fill="var(--accent)"/><circle cx="164" cy="96" r="16.5" fill="none" stroke="var(--secondary)" stroke-width="1.5"/><circle cx="234" cy="96" r="17" fill="var(--accent)"/><circle cx="304" cy="96" r="17" fill="var(--accent)"/><circle cx="374" cy="96" r="17" fill="var(--accent)"/><circle cx="444" cy="96" r="17" fill="var(--accent)"/><circle cx="514" cy="96" r="17" fill="var(--accent)"/><circle cx="584" cy="96" r="17" fill="var(--accent)"/><circle cx="654" cy="96" r="16.5" fill="none" stroke="var(--secondary)" stroke-width="1.5"/><circle cx="724" cy="96" r="17" fill="var(--accent)"/><circle cx="794" cy="96" r="17" fill="var(--accent)"/><circle cx="864" cy="96" r="17" fill="var(--accent)"/><circle cx="934" cy="96" r="17" fill="var(--accent)"/></svg><figcaption>The 28 X-rays with no recorded disease. Gold: the search returned at least one abnormal report (24). Outlined: every report it returned was normal (4).</figcaption></figure>

It almost never did, and the reason is simple once you see it. To an image search, two X-rays are alike when the bodies, the positioning and the exposure are alike. Disease is a small part of the picture. The search is answering *what looks like this film?* and the model reads the answer as *what this patient has*.

That is how a healthy person ends up with someone else's illness in their report.

## More similar is not safer

The obvious repair is to be stricter and only accept very close matches. That fails too. When we split the studies into four groups by how similar their best match was, the most similar group had the highest rate of borrowed findings, at 84%.[^quartiles]

[^quartiles]: From least to most similar, the rates were 80%, 80%, 60% and 84%. Nearly every best match scored between 0.86 and 0.98, so the number has little room to tell good neighbours from bad ones.

What did separate good evidence from bad was agreement about disease. When we kept only the reports that shared the patient's own findings, 61% of the unsupported material disappeared and none of the useful coverage was lost. All 28 healthy X-rays were protected.

I have to be careful with that result. We used the true labels to do the filtering, and a real system won't have them. It is a ceiling and not a product. What it gives us is a direction: a filter should ask whether two patients share a condition, not whether their images look alike.

It also saved us from ourselves. The fix we had planned to build relied partly on image similarity. Had we built it first, it would have trusted the very signal we had just shown doesn't work.

## Why this matters here

Hospitals across Africa that adopt these systems may well search their own archives, and many of those archives will be small. A small archive holds fewer true look-alikes, so a healthy patient is more likely to be matched with a sick one. Where radiologists are scarce, a made-up finding is also harder to catch. It can mean another scan, another bill and weeks of worry for someone who was well.

Ours is a pilot: 100 studies, a general-purpose model and a filter that can't yet exist outside the lab. But the lesson travels further than chest X-rays. If your system looks things up before it answers, don't only test it on the days the search goes well. Hand it the wrong evidence on purpose, and see what it does.
