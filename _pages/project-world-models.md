---
layout: single
title: "Local Adaptation under Structural Shift"
permalink: /projects/world-models/
author_profile: true
excerpt: "Can a world model repair a local change while preserving predictions that still work? We test what the model can relearn when some update directions are protected."
---

<link rel="stylesheet" href="/assets/css/research.css?v={{ site.time | date: '%s' }}">
<div class="research-detail rp-study">
<a class="rp-back" href="/projects/">← Projects</a>
<p class="rp-kicker">Ph.D. research · AAAI-27 Doctoral Consortium</p>
<p class="rp-lead">Suppose a robot encounters a slippery patch of floor. Its world model needs to learn how the robot moves on that patch while keeping its predictions accurate everywhere else. Can it do both if the same parameters control both predictions?</p>

<h2 id="hard-protection">When Does Hard Protection Prevent World-Model Repair?</h2>
<p class="study-byline"><strong>Xiang Chen Zhu</strong> and Yassine Yaakoubi · CPAL 2027 manuscript</p>
<p>Hard protection blocks changes along the parameter directions that most affect predictions we want to preserve. We tested whether the model could still adapt without them.</p>
<p>Across nine world-model architectures in a navigation environment, a fitted update corrected <strong>87%</strong> of the prediction error in the changed region. Removing its component along the protected directions left only <strong>13%</strong> corrected. When we trained again with those directions blocked from the start, the models corrected <strong>85%</strong>.</p>

<figure class="rp-figure study-chart">
<a href="/images/research/world-model-repair.svg"><img src="/images/research/world-model-repair.svg" width="600" height="274" alt="Prediction error corrected in the changed region. Fitted update 87%, after deletion 13%, retraining with the same directions blocked 85%."></a>
<figcaption>We measured error on held-out transitions in the changed region. Both training runs started from the same checkpoint and used the same penalty for changing predictions elsewhere.</figcaption>
</figure>

<p>Deleting part of an update tells us which directions the optimizer used. Retraining asks whether it could find another way to make the repair. In these experiments the models recovered almost all of the original improvement through other directions.</p>

<h3>Which directions matter?</h3>
<p>In a one-block predictor, we blocked the 35% of directions to which old predictions were most sensitive. Adam then made almost no repair. Under a random constraint of the same dimension, it corrected 81% of the error. A second-order solver recovered some accuracy under the original constraint, but required much larger parameter changes than training with the penalty alone.</p>

<h2>How do we locate the change?</h2>
<p>Our earlier experiments asked what evidence a model needs before it can adapt. In an environment with 16 regional mechanisms, 64 probes spread evenly across regions located the change in <strong>90.8%</strong> of trials. Following the original task located it in <strong>42.6%</strong>.</p>
<figure class="rp-figure study-scene">
<img src="/images/research/world-models-thumb.webp" alt="Navigation environment used to test changes to local dynamics" loading="lazy">
<figcaption>The navigation environment used to study local changes.</figcaption>
</figure>
<p>With only 16 transitions, a broad update penalized for disturbing old predictions worked best. At 64 transitions, local revision cut one-step mean squared error from 0.0222 to 0.0108. My dissertation asks how to use this evidence to choose an update that improves the agent’s next decision.</p>

<p class="rp-pub"><strong>Dissertation</strong> · <em>Identifiable Mechanism-Factored World Models for Local Adaptation under Structural Shift</em>. Supervised by Prof. Yassine Yaakoubi at Concordia University. Selected for the <a href="https://aaai.org/conference/aaai/aaai-27/thirty-second-aaai-sigai-doctoral-consortium-call-for-proposals/">AAAI-27 Doctoral Consortium</a>.</p>
<p><a href="/projects/">All projects</a> · <a href="/publications/">Publications ↗</a></p>
</div>
