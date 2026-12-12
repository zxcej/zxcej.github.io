---
layout: single
title: "Rank Cuts for Fault-Tolerant Selection with Group Capacities"
permalink: /projects/rankcut/
author_profile: true
excerpt: "RankCut characterizes the cheapest selection that can survive resource losses under group capacities. We test it on electric-vehicle charging and satellite downlink reservations."
---

<link rel="stylesheet" href="/assets/css/research.css?v={{ site.time | date: '%s' }}">
<div class="research-detail rp-study">
<a class="rp-back" href="/projects/">← Projects</a>
<p class="rp-kicker">Combinatorial optimization · CPAIOR 2027 manuscript</p>
<p class="study-byline"><strong>Xiang Chen Zhu</strong> and Yassine Yaakoubi · Concordia University</p>

<p class="rp-lead">What is the cheapest set of resources that can still meet demand after any <em>k</em> failures? When resources share a capacity limit, the answer can depend on where we place a single spare.</p>

<h2>Why five items can be enough</h2>
<p>Consider three groups, each able to supply one unit as long as it has a surviving item. We need two units after any two losses. Buying two items each in A and B leaves us short if both items in A fail. Adding a single item in C guarantees two units.</p>

<div class="rank-demo" data-rank-demo hidden>
  <p id="loss-guide">Select up to two items to mark them as lost. Try A1 and A2, then switch plans.</p>
  <div class="rank-actions">
    <div role="group" aria-label="Purchase plan">
      <button type="button" data-plan="4" aria-pressed="false">4 items</button>
      <button type="button" data-plan="5" aria-pressed="true">5 items</button>
    </div>
    <button type="button" data-restore>Restore all</button>
  </div>
  <div class="rank-groups" role="group" aria-label="Item losses" aria-describedby="loss-guide">
    <div data-group="A"><strong>Group A</strong><div><button type="button" aria-pressed="false">A1</button><button type="button" aria-pressed="false">A2</button></div></div>
    <div data-group="B"><strong>Group B</strong><div><button type="button" aria-pressed="false">B1</button><button type="button" aria-pressed="false">B2</button></div></div>
    <div data-group="C"><strong>Group C</strong><div><button type="button" aria-pressed="false">C1</button><span hidden>Empty</span></div></div>
  </div>
  <p class="rank-result" role="status" aria-atomic="true"></p>
</div>
<script src="/assets/js/rankcut.js?v={{ site.time | date: '%s' }}" defer></script>

<p><strong>Five is optimal at unit prices.</strong> With four items or fewer, the two least stocked groups hold at most two items between them. Two losses can empty both groups, leaving at most one unit of supply.</p>

<h2>The rank cut</h2>
<p>Suppose a set of groups can supply at most three units and the target is five. We need two units from outside that set even if all losses occur there. To tolerate two losses, we must buy at least four items outside the set.</p>
<p>In general, if a set of groups falls <em>s</em> units short of the target, we must buy at least <strong><em>s</em> + <em>k</em> items outside it</strong> to withstand <em>k</em> losses. Satisfying this inequality for every set with a positive shortfall guarantees that the purchase survives every allowed failure pattern. RankCut uses these inequalities to rule out infeasible purchases.</p>
<p>We prove that the problem with arbitrary group capacities is <strong>strongly NP-hard even when every item costs one</strong>. For disjoint groups and a fixed number of losses, we give an exact dynamic program that runs in time linear in the number of items.</p>

<h2>Can the solver certify the answer before branching?</h2>
<p>We tested whether the initial optimization bounds could prove that a feasible solution was optimal or that no solution existed. On held-out JPL electric-vehicle charging data, RankCut settled <strong>all 242 cases</strong> remaining after screening. The ordered-loss formulation settled 204 with the same feasible solutions available to both methods.</p>

<figure class="rp-figure study-chart">
<a href="/images/research/rankcut-bounds.svg"><img src="/images/research/rankcut-bounds.svg" width="600" height="320" loading="lazy" alt="Cases certified at the root. JPL charging had 242 of 242 for RankCut and 204 for ordered loss. SOHO downlinks had 66 of 72 versus 49."></a>
<figcaption>Bars show the share of cases proved optimal or infeasible at the root. Each pair uses its own dataset total. The SOHO test used a linear-size formulation of the rank inequalities.</figcaption>
</figure>

<p>On 72 SOHO satellite downlink reservation cases, the rank formulation proved 66 cases at the root, compared with 49 for ordered loss. The median paired reduction in solve time was 12% in SCIP, 17% in HiGHS and 32% in CP-SAT.</p>
<p class="rp-pub"><a href="/projects/">← All projects</a> · <a href="/publications/">Publications ↗</a></p>
</div>
