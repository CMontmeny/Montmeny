---
title: Charles Montmeny · cmontmeny.com
layout: layout.njk
permalink: /index.html
nav: accueil
---

  <section class="intro">
    <p>Bonjour ! Je suis Charles Montmeny, artiste écologiste à Québec. J'étudie en aménagement et environnement forestiers à l'Université Laval, et ce qui me tient le plus à cœur, ce sont les projets de conservation et la vulgarisation scientifique, parler de la forêt et d

u vivant avec le monde. Je fais aussi de la musique, de la radio, du son et des zines. Voici ce que je fais, et ce que j'ai fait.</p>
    <p>Le résumé de mon parcours est sur la page <a href="parcours.html">Parcours</a>.</p>
    <p>Pour me rencontrer, tu peux <a href="https://calendar.app.google/vJUoo9TyddpsEjr98">prendre rendez-vous ici</a> : rencontre de 30 minutes, tu choisis un moment qui te convient.</p>
  </section>

  <section class="en-ce-moment">
    <h2>En ce moment</h2>
    <ul>
      <li>Étudiant en aménagement et environnement forestiers à l'Université Laval</li>
      <li>Auxiliaire de recherche au laboratoire d'Evelyne Thiffault (sols forestiers)</li>
      <li>Je prépare le Salon de la forêt 2027 avec la SSF</li>
      <li>Président de la Radio Faunique</li>
    </ul>
  </section>

  <section class="axes">
    <h2>Conservation et vulgarisation</h2>
    <ul>
      <li><strong>Salon de la forêt 2027 (SSF)</strong> : j'organise les conférences du Salon, pour faire entendre des voix de la forêt, de la conservation et des territoires.</li>
      <li><strong>Recherche en sols forestiers</strong> : auxiliaire au laboratoire d'Evelyne Thiffault, où je mets les mains dans la matière, littéralement.</li>
    </ul>
  </section>

  <section id="projets" aria-label="Projets">

    <h2 class="projets-titre">Projets</h2>

{% for projet in collections.projets | sort(attribute="data.ordre") %}<article class="projet">
<h3><a href="{{ projet.url | replace("/", "", 1) }}">{{ projet.data.nom }}</a></h3>
<p class="lieu-annee">{{ projet.data.lieu_annee }}</p>
<p class="desc">{{ projet.data.desc }}</p>
</article>
{% endfor %}

  </section>
