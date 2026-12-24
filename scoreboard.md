---
layout: default
title: Predictions scoreboard
permalink: /scoreboard/
---
{% assign weeks = site.data.predictions.picks | map: "week" | uniq | join: "|" | split: "|" | reverse %}

{% assign o_right = 0 %}{% assign o_wrong = 0 %}
{% for p in site.data.predictions.picks %}
  {% if p.result == 'right' %}{% assign o_right = o_right | plus: 1 %}{% endif %}
  {% if p.result == 'wrong' %}{% assign o_wrong = o_wrong | plus: 1 %}{% endif %}
{% endfor %}
{% assign o_graded = o_right | plus: o_wrong %}

<h1>Predictions scoreboard</h1>
<p class="sb-overall">Season record: <strong>{{ o_right }}-{{ o_wrong }}</strong>
{% if o_graded > 0 %}({{ o_right | times: 100.0 | divided_by: o_graded | round }}%){% endif %}</p>


{% for w in weeks %}
  {% unless w == "" %}
  {% assign right = 0 %}{% assign wrong = 0 %}{% assign pending = 0 %}
  {% for p in site.data.predictions.picks %}
    {% if p.week == w %}
      {% if p.result == 'right' %}{% assign right = right | plus: 1 %}{% endif %}
      {% if p.result == 'wrong' %}{% assign wrong = wrong | plus: 1 %}{% endif %}
      {% if p.result == 'pending' %}{% assign pending = pending | plus: 1 %}{% endif %}
    {% endif %}
  {% endfor %}
  <h2>Week {{ w }}</h2>
  {% if pending > 0 %}
    <p class="sb-record"><strong>{{ right }}-{{ wrong }}</strong> &middot; {{ pending }} pending</p>
    <table class="sb-table">
      <thead><tr><th>Game</th><th>My pick</th><th>Result</th></tr></thead>
      <tbody>
      {% for p in site.data.predictions.picks %}
        {% if p.week == w %}
        <tr>
          <td>{% if p.away %}{{ p.away }} @ {{ p.home }}{% else %}{{ p.matchup }}{% endif %}</td>
          <td>
            {% if p.pick == 'away' %}{% if p.away %}{{ p.away }}{% else %}Away{% endif %}
            {% elsif p.pick == 'home' %}{% if p.home %}{{ p.home }}{% else %}Home{% endif %}
            {% else %}Not picked yet{% endif %}
          </td>
          <td><span class="sb-badge sb-{{ p.result }}">{{ p.result | capitalize }}</span></td>
        </tr>
        {% endif %}
      {% endfor %}
      </tbody>
    </table>
  {% else %}
    <p class="sb-record">Week record: <strong>{{ right }}-{{ wrong }}</strong></p>
  {% endif %}
  {% endunless %}
{% endfor %}

<style>
  .sb-overall { font-size: 1.3rem; }
  .sb-record { font-size: 1.1rem; }
  .sb-table { width: 100%; border-collapse: collapse; margin-bottom: 24px; }
  .sb-table th, .sb-table td { text-align: left; padding: 10px 8px; border-bottom: 1px solid #ddd; }
  .sb-badge { padding: 2px 10px; font-weight: 700; border: 2px solid #111; }
  .sb-right { background: #c0932f; }
  .sb-wrong { background: #fff; text-decoration: line-through; }
  .sb-pending, .sb-tie, .sb-no-pick { background: #eee; }
</style>
