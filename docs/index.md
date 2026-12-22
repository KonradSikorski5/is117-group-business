---
layout: page
navbar: false
sidebar: false
pageClass: home-page
title: Exit Fresh
---

<main class="home-main">
<div class="hero">
<div class="hero-inner">
<div class="hero-copy">
<p class="eyebrow">IS117 team project · Konrad Sikorski and Safwaan Arif</p>
<h1>Exit Fresh</h1>
<p class="hero-lead">A small car cleaning kit for students who commute: wipes, a cloth, a brush, and a scent you pick. Pick a scent, see the full price, place a demo order, and it's still there after you reload.</p>
<p class="hero-price"><strong>$18</strong> kit <span aria-hidden="true">·</span> <strong>+$5</strong> refill <span aria-hidden="true">·</span> demo orders only</p>
<div class="hero-buttons">
<a class="btn btn-primary" href="./store/a.html" target="_self">Try the store <span class="btn-note">Version A</span></a>
<a class="btn btn-ghost" href="./store/b.html" target="_self">Try Version B</a>
</div>
</div>
<figure class="hero-photo">
<img src="/images/photos/exit-fresh-detailing.jpg" alt="Someone cleaning a car dashboard with a small detail brush" width="1200" height="675" />
<figcaption>Stock photo: <a href="https://unsplash.com/photos/pdMgepnEapo">Luay Barani on Unsplash</a>. Not our kit.</figcaption>
</figure>
</div>
</div>

<div class="home">

<ul class="stat-strip" aria-label="Project at a glance">
<li><strong>2</strong><span>versions, same kit and checkout</span></li>
<li><strong>4</strong><span>automated price tests pass</span></li>
<li><strong>Dec 8</strong><span>outside tester passed both</span></li>
<li><strong>2 of 2</strong><span>problems he found are fixed</span></li>
</ul>

<section class="home-section" aria-labelledby="versions-title">
<div class="section-head">
<p class="kicker">A/B test</p>
<h2 id="versions-title">Try both versions</h2>
<p>Same kit, same price, same checkout. Only the order of the page changes. Use the buttons at the top to open them.</p>
</div>
<div class="version-grid">
<figure class="version-card">
<img src="/images/exit-fresh-a.jpg" alt="Version A: the headline, the price, and a photo of someone detailing a car" width="1280" height="800" loading="lazy" />
<figcaption>
<span class="tag tag-pick">The one we'd launch</span>
<strong>Version A: kit first</strong>
<span>Built by Konrad. What's inside, the scent picker, and the full price come first.</span>
</figcaption>
</figure>
<figure class="version-card">
<img src="/images/exit-fresh-b.jpg" alt="Version B: a free 5-minute car reset checklist before the kit" width="1280" height="800" loading="lazy" />
<figcaption>
<span class="tag">Alternative</span>
<strong>Version B: checklist first</strong>
<span>Built by Safwaan. A free 5-minute car reset checklist comes first, then the kit.</span>
</figcaption>
</figure>
</div>
<div class="table-wrap">
<table class="compare">
<caption class="sr-only">Version A compared with Version B</caption>
<thead><tr><th scope="col">Compare</th><th scope="col">Version A</th><th scope="col">Version B</th></tr></thead>
<tbody>
<tr><th scope="row">First thing you see</th><td>The kit and the full price</td><td>A free 5-minute car reset checklist</td></tr>
<tr><th scope="row">Built by</th><td>Konrad</td><td>Safwaan</td></tr>
<tr><th scope="row">Price</th><td>$18.00, or $23.00 with refill</td><td>$18.00, or $23.00 with refill</td></tr>
<tr><th scope="row">Checkout</th><td>Shared demo checkout, order kept after reload</td><td>Shared demo checkout, order kept after reload</td></tr>
</tbody>
</table>
</div>
</section>

<section class="home-section" aria-labelledby="team-title">
<div class="section-head">
<p class="kicker">Team</p>
<h2 id="team-title">Who did what</h2>
<p>We split the work, then each of us tested the other's part.</p>
</div>
<div class="people">
<article class="person">
<div class="person-head"><span class="avatar" aria-hidden="true">KS</span><h3>Konrad Sikorski</h3></div>
<p class="person-label">Built</p>
<ul>
<li>Version A, kit first</li>
<li>The "What's inside" list and the price summary</li>
<li>The shared price code and its 4 tests</li>
</ul>
<p class="person-label">Checked for Safwaan</p>
<ul>
<li>Reviewed, tested, and merged Version B (PR #9)</li>
<li>Retest on Version B: passed</li>
</ul>
</article>
<article class="person">
<div class="person-head"><span class="avatar" aria-hidden="true">SA</span><h3>Safwaan Arif</h3></div>
<p class="person-label">Built</p>
<ul>
<li>Version B, checklist first</li>
<li>The scent picker (3 scents + Unscented) and the refill</li>
<li>Demo checkout with order history</li>
</ul>
<p class="person-label">Checked for Konrad</p>
<ul>
<li>Reviewed and approved Version A (PR #4)</li>
<li>Retest on Version A: passed</li>
</ul>
</article>
</div>
<div class="outside-test">
<h3>Outside test</h3>
<p>Vincent Steiner, a classmate outside our team, tried both versions on Dec 8 with no help. Both checked out at $23.00. He found two problems: the choices stayed checked after ordering, and he had to scroll to reach the refill box and email. We fixed both.</p>
</div>
</section>

</div>

<div class="home-band">
<div class="home-band-inner">
<section aria-labelledby="steps-title">
<div class="section-head">
<p class="kicker">Process</p>
<h2 id="steps-title">How we built it</h2>
<p>Each step has its own page.</p>
</div>
<ol class="timeline">
<li>
<span class="step-num" aria-hidden="true">1</span>
<div><h3>Research</h3><p>We checked Chemical Guys, Armor All, and Little Trees, then picked commuting students as the customer.</p><a href="./research">Research findings →</a></div>
</li>
<li>
<span class="step-num" aria-hidden="true">2</span>
<div><h3>Plan</h3><p>Two approaches we compared, user stories with checks, and who builds and reviews each part.</p><a href="./plan">Group plan →</a></div>
</li>
<li>
<span class="step-num" aria-hidden="true">3</span>
<div><h3>Build A/B</h3><p>Version A shows the kit first. Version B starts with a free 5-minute car reset checklist.</p><a href="./build">Both versions and our checks →</a></div>
</li>
<li>
<span class="step-num" aria-hidden="true">4</span>
<div><h3>Improve</h3><p>Which version we'd launch, the outside tester, and what we changed.</p><a href="./improve">Improve record →</a></div>
</li>
<li>
<span class="step-num" aria-hidden="true">5</span>
<div><h3>Team and reviews</h3><p>Who did what, and every review issue with its fix.</p><a href="./team">Team page →</a></div>
</li>
</ol>
</section>
</div>
</div>
</main>
