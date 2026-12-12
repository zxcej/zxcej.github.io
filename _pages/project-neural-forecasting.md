---
layout: single
title: "What Is History Worth? Past Recordings and Within-Day Structure in Neural Forecasting"
permalink: /projects/neural-forecasting/
author_profile: true
excerpt: "Across 27 recording days, the value of an earlier neural recording fell sharply as more trials became available on the new day."
---

<link rel="stylesheet" href="/assets/css/research.css">
<div class="research-detail rp-history">
<p class="history-authors"><strong>Xiang Chen Zhu</strong>, Diaa Azzam and Yassine Yaakoubi · Concordia University</p>
<p class="history-venue"><a href="https://neuroai-multimodal-workshop.github.io/">AAAI-27 NeuroAI 2.0 Workshop</a> · Montréal, February 22, 2027<br>Non-archival short paper accepted for in-person poster presentation</p>

<p class="rp-lead">How much does a past recording help once we use what neurons have in common today? We compared forecasts across 27 recording days in four monkeys. With <strong>four calibration trials</strong>, an earlier recording reduced mean forecast error by a further <strong>1.3–1.6%</strong>. With <strong>32 trials</strong>, the average reduction was at most <strong>0.12%</strong>.</p>

<figure class="rp-figure history-heatmap">
<div class="history-panels">
<a href="/images/research/history-40ms.webp"><img src="/images/research/history-40ms.webp" width="610" height="489" alt="40 ms ahead. With four trials, history reduced error by 2.26% in monkey C, 0.36% in M, 0.15% in T and 0.37% in L."></a>
<a href="/images/research/history-100ms.webp"><img src="/images/research/history-100ms.webp" width="610" height="489" alt="100 ms ahead. The largest four-trial improvement was 2.71% in monkey C. It fell to 0.19% at 32 trials."></a>
<a href="/images/research/history-200ms.webp"><img src="/images/research/history-200ms.webp" width="610" height="489" alt="200 ms ahead. All four monkeys benefited at four trials. The incremental gain fell below 0.2% in each monkey by 32 trials."></a>
</div>
<figcaption><strong>What an earlier recording adds.</strong> Cells show the percentage reduction in squared forecast error relative to same-day pooling, averaged separately for each monkey. The four monkeys contributed 14, 5, 5 and 3 recording days respectively (26 days total at 64 trials). Red indicates improvement and blue indicates higher error. The panels show predictions 40, 100 and 200 ms ahead.</figcaption>
</figure>

<h2>How many trials is a past recording worth?</h2>
<p>We kept the forecaster fixed and changed only where it learned a shared pattern of neural activity over time. It could start from zero, pool neurons on the new day, or use the same animal’s most recent earlier recording.</p>
<p>At 40 ms, matching the model that used history and four trials took a median of <strong>13.4 extra trials</strong> starting from zero. Pooling neurons on the new day cut that gap to <strong>3.1 trials</strong>. Across the three forecast horizons, pooling alone recovered 38–59% of the improvement attributed to history.</p>

<div class="history-pair">
<figure class="rp-figure">
<h3>Extra trials needed to match history</h3>
<a href="/images/research/history-trials.webp"><img src="/images/research/history-trials.webp" alt="Relative to same-day pooling, history was worth 3.1, 3.7 and 6.6 extra trials at 40, 100 and 200 ms." loading="lazy"></a>
<figcaption>Gray bars show the median starting from zero. Blue bars show the median with same-day pooling. Dots are recording days and triangles mark estimates above 60 trials.</figcaption>
</figure>
<figure class="rp-figure">
<h3>Error in the shared temporal pattern</h3>
<a href="/images/research/history-profile.webp"><img src="/images/research/history-profile.webp" alt="At 40 ms, median relative error for same-day pooling fell from 0.31 to 0.11 while the earlier recording stayed near 0.12." loading="lazy"></a>
<figcaption>At 40 ms, the pattern learned on the new day (blue squares) approached the accuracy of the earlier pattern (orange triangles). Shading shows the middle half of recording days.</figcaption>
</figure>
</div>

<h2>When can a pretrained model stay frozen?</h2>
<p>In a second study, we tested a neural transformer, NDT-Stitch, on nine recording sessions from seven mice. We froze the backbone and trained only the input, output and session-specific parameters. With all training data, pretraining reduced the average cost of freezing by <strong>0.079 D²</strong>. With 128 training samples, fine-tuning matched freezing on average when we used validation data to choose how quickly the backbone could change.</p>
<figure class="rp-figure history-mice">
<a href="/images/research/history-freezing.webp"><img src="/images/research/history-freezing.webp" width="903" height="394" alt="Frozen versus fully updated model scores. Pretrained models lie closer to equal scores than randomly initialized models." loading="lazy"></a>
<figcaption>Each point represents one mouse. Points on the diagonal have the same predictive score (Poisson deviance explained, D²) with a frozen or fully updated backbone. The gap below the line measures the cost of freezing.</figcaption>
</figure>

<h2 id="main-2026">Earlier work · MAIN 2026 Best Poster</h2>
<p><em>Stable world models from an unstable motor code: diverse movements shape recovery from representational drift</em></p>
<p>Across 18 recording sessions in three macaques, we compared one reach in each of four directions with eight reaches in each of two neighboring directions. The four diverse reaches gave better velocity decoding on 43 of 45 pairs of recording days and better neural forecasts on all 45. This work with Diaa Azzam and Yassine Yaakoubi received the <strong>UNIQUE Neuro-AI Best Poster Award (PhD level)</strong> at MAIN 2026. <a href="https://www.main2026.org/abstracts">Conference abstracts ↗</a></p>

<figure class="rp-figure">
<img src="/images/research/neural-calibration.webp" alt="Four diverse reaches outperformed 16 concentrated reaches on 43 of 45 recording-day pairs for decoding and all 45 for forecasting." loading="lazy">
<figcaption>Each dot represents a pair of recording days. Teal marks pairs where calibration across four directions performed better on held-out movements.</figcaption>
</figure>

<p class="rp-pub"><a href="/projects/">← All projects</a> · <a href="/publications/">Publications ↗</a></p>
</div>
