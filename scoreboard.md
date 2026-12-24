---
layout: default
title: Predictions scoreboard
permalink: /scoreboard/
---
{% assign all = site.data.predictions.picks %}
{% assign made = all | where_exp: "p", "p.pick == 'away' or p.pick == 'home'" %}
{% assign right = made | where: "result", "right" | size %}
{% assign wrong = made | where: "result", "wrong" | size %}
{% assign pending = made | where: "result", "pending" | size %}
{% assign graded = right | plus: wrong %}
{% assign sorted = made | sort: "date" | reverse %}

<h1>Predictions scoreboard</h1>
<p class="sb-record"><strong>{{ right }}-{{ wrong }}</strong>
{% if graded > 0 %}({{ right | times: 100.0 | divided_by: graded | round }}% correct){% endif %}
&middot; {{ pending }} pending</p>

<table class="sb-table">
  <thead><tr><th>Date</th><th>Game</th><th>My pick</th><th>Result</th></tr></thead>
  <tbody>
  {% for p in sorted %}
    <tr>
      <td>{{ p.date | date: "%b %d, %Y" }}</td>
      <td>{{ p.away }} @ {{ p.home }}</td>
      <td>{% if p.pick == 'away' %}{{ p.away }}{% else %}{{ p.home }}{% endif %}</td>
      <td><span class="sb-badge sb-{{ p.result | replace: ' ', '-' }}">{{ p.result | capitalize }}</span></td>
    </tr>
  {% endfor %}
  </tbody>
</table>

<style>
  .sb-record { font-size: 1.3rem; }
  .sb-table { width: 100%; border-collapse: collapse; }
  .sb-table th, .sb-table td { text-align: left; padding: 10px 8px; border-bottom: 1px solid #ddd; }
  .sb-badge { padding: 2px 10px; font-weight: 700; border: 2px solid #111; }
  .sb-right { background: #c0932f; }
  .sb-wrong { background: #fff; text-decoration: line-through; }
  .sb-pending, .sb-tie { background: #eee; }
</style>
