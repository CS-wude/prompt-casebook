---
title: 提示词案例手册
layout: book
---
{% assign first_chapter = site.data.chapters | first %}
<main id="main" class="homepage">
  <section class="hero" aria-labelledby="home-title">
    <div class="intro">
      <h1 id="home-title">提示词<br>案例手册</h1>
      <p>从实际案例出发，记录问题背景、发现过程和 AI 协作经验。每篇附一句可直接使用的提示词。</p>
      <div class="hero-actions">
        <a class="primary-button" href="{{ first_chapter.url | relative_url }}">开始阅读 <span aria-hidden="true">→</span></a>
        <a class="text-link" href="#contents">查看目录</a>
      </div>
    </div>
    <div class="cover-stage" aria-hidden="true">
      <div class="book-cover">
        <div class="cover-label">PROMPT CASEBOOK</div>
        <div class="cover-title">提示词<br>案例手册</div>
        <div class="cover-art"><i></i><i></i><i></i></div>
        <div class="cover-imprint">案例与方法</div>
      </div>
    </div>
  </section>
  <section id="contents" class="contents" aria-labelledby="contents-title">
    <div class="section-heading"><h2 id="contents-title">全书目录</h2><span>{{ site.data.chapters.size }} 篇案例</span></div>
    {% assign sections = site.data.chapters | group_by: 'section' %}
    {% for section in sections %}
      <div class="volume">
        <h3>{{ section.name | escape }}</h3>
        <ul>
          {% for chapter in section.items %}
            <li><a href="{{ chapter.url | relative_url }}">
              <div><h4>{{ chapter.title | escape }}</h4><p>{{ chapter.summary | escape }}</p></div>
              <span class="case-type">{{ chapter.category | escape }}</span><span class="chapter-arrow" aria-hidden="true">↗</span>
            </a></li>
          {% endfor %}
        </ul>
      </div>
    {% endfor %}
  </section>
</main>
