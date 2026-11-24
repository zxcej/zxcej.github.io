---
layout: single
title: "How the Review Form Changes AI Scores"
permalink: /projects/ai-reviewers/
author_profile: true
---

<link rel="stylesheet" href="/assets/css/research.css">
<div class="research-detail">
<a class="rp-back" href="/projects/">← Projects</a>
<p class="rp-kicker">AI evaluation · Peer review</p>

<p class="rp-lead">How much of an AI reviewer’s apparent harshness comes from the instructions on the review form? We asked the same models to review the same 80 ICLR submissions while changing what they had to report about each weakness.</p>

<p>GPT-6.1 Sol gave its lowest soundness score to 15 papers on the original form. That rose to 31 when it labeled the severity of each weakness after scoring, and to 35 when it supplied the labels before scoring. A control form asking for topic labels produced 11. The drop in soundness scores occurred without a corresponding drop in acceptance recommendations.</p>

<figure class="rp-figure">
<img src="/images/research/reviewer-protocols.webp" alt="Papers receiving Sol’s lowest soundness score out of 80: 15 with no labels, 31 with severity labels after scoring, 35 with severity labels before scoring, and 11 with topic labels." loading="lazy">
<figcaption>Only the reporting instructions changed across forms. Each bar counts papers that received the lowest soundness rating.</figcaption>
</figure>

<h2>Which human reviews set the benchmark?</h2>
<p>We split each paper’s human reviews into two groups. One group selected the top-rated papers. In that group, every review recommended acceptance. Among the reviews held out from selection, 52% recommended acceptance for those same papers. Even a human reviewer can appear harsh when measured against the reviews that selected the sample.</p>

<p class="rp-pub"><em>Measuring Harshness Can Create It: Reference and Protocol Effects in Evaluating AI Reviewers</em> is under review at the AAAI-27 Workshop on Effective and Efficient Evaluation for AI Scientists. <a href="/publications/">Publications ↗</a></p>
</div>
