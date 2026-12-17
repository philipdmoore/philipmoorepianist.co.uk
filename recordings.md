---
description: "Explore Philip Moore’s chamber, ensemble and piano duo recordings, with links to albums and a listening playlist."
layout: default
title: Recordings
permalink: /recordings/
banner_image: 6327457252-banner.jpg
bottom_image: IMG_2760.jpg
---

<nav class="press-links album-links" aria-label="Recording categories"><a href="#recording-section-1">Solo / Chamber</a><a href="#recording-section-2">Piano Duo</a><a href="#recording-section-3">Colin Currie Group</a><a href="#recording-section-4">Accompaniment</a><a href="#recording-section-5">Orchestral</a><a href="#playlist">Spotify playlist</a></nav>

<div class="recordings-catalogue">
  {% for section in site.data.recordings %}
    <section class="recording-section" aria-labelledby="recording-section-{{ forloop.index }}">
      <h2 id="recording-section-{{ forloop.index }}">{{ section.category }}</h2>
      <div class="recording-grid">
        {% for album in section.albums %}
          <article class="recording-card">
            <a class="recording-cover-link" href="{{ album.url }}" aria-label="{{ album.title }} album page">
              {% assign cover_path = 'recordings/' | append: album.cover %}<img {% include size.html image=cover_path %} class="recording-cover" src="{{ '/assets/images/recordings/' | append: album.cover | relative_url }}" alt="{{ album.title }} album cover" loading="lazy">
            </a>
            <div class="recording-info">
              <h3 class="recording-title">
                <a href="{{ album.url }}">{{ album.title }}</a>
              </h3>
              <p class="recording-artist">{{ album.artist }}</p>
              <p class="recording-release">Released {{ album.released }}</p>
            </div>
          </article>
        {% endfor %}
      </div>
    </section>
  {% endfor %}
</div>

<section class="recording-section"><h2 id="playlist">Spotify playlist</h2>
{% include spotify.html id="playlist/48Ts3CFkxt9bpD43HZpY1w?si=da473c07b432482a" height="352" %}
</section>
