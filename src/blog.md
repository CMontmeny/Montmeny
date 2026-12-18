---
title: "Blog · Charles Montmeny"
layout: layout.njk
permalink: /blog.html
nav: blog
---
<section class="blog">
<h2 class="projets-titre">Blog</h2>
{% if collections.blog.length %}
{% for billet in collections.blog | reverse %}<article class="projet">
<h3><a href="{{ billet.url | replace("/", "", 1) }}">{{ billet.data.nom or billet.data.title }}</a></h3>
<p class="lieu-annee">{{ billet.date | dateFr }}</p>
{% if billet.data.desc %}<p class="desc">{{ billet.data.desc }}</p>{% endif %}
</article>
{% endfor %}
{% else %}
<p>Aucun billet pour l'instant.</p>
{% endif %}
</section>
