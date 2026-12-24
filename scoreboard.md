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
  
<h1>Predictions scoreboard</h1>  
<p class="sb-overall">Season record: <strong>{{ o_right }}-{{ o_wrong }}</strong>  
{% assign o_graded = o_right | plus: o_wrong %}  
{% if o_graded > 0 %}({{ o_right | times: 100.0 | divided_by: o_graded | round }}%){% endif %}</p>  
  
{% for w in weeks %}  
  {% unless w == "" %}  
  {% assign right = 0 %}{% assign wrong = 0 %}{% assign pending = 0 %}  
  {% for p in site.data.predictions.picks %}  
    {% if p.week == w %}  
      {% if p.result == 'right' %}{% assign right = right | plus: 1 %}{% endif %}  
      {% if p.result == 'wrong' %}{% assign wrong = wrong | plus: 1 %}{% endif %}  
      {% if p.result
