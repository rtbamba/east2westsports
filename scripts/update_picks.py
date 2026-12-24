import json  
import datetime as dt  
import urllib.request  
from zoneinfo import ZoneInfo  
import yaml  
  
FILE = "_data/predictions.yml"  
LEAGUES = {"NFL": "football/nfl"}  
ET = ZoneInfo("America/New_York")  
  
# First game day of the NFL regular season for the current season.  
# UPDATE THIS EACH SEASON (e.g. 2027 season -> dt.date(2027, 9, 9)).  
SEASON_START = dt.date(2026, 9, 9)  
  
  
def week_label(date_str):  
    """Turn a game date into 'Week N' based on the season start."""  
    try:  
        d = dt.date.fromisoformat(str(date_str))  
        wk = ((d - SEASON_START).days // 7) + 1  
        return f"Week {max(1, wk)}" if wk >= 1 else "Preseason"  
    except Exception:  
        return "Unknown"  
  
  
def fetch(path, start, end):  
    url = (f"https://site.api.espn.com/apis/site/v2/sports/{path}/scoreboard"  
           f"?dates={start:%Y%m%d}-{end:%Y%m%d}&limit=300")  
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})  
    with urllib.request.urlopen(req, timeout=30) as r:  
        return json.load(r).get("events", [])  
  
  
def parse(e):  
    comp = e["competitions"][0]  
    side = {c["homeAway"]: c for c in comp["competitors"]}  
    when = dt.datetime.fromisoformat(e["date"].replace("Z", "+00:00")).astimezone(ET)  
    state = e["status"]["type"]["state"]  # pre, in, post  
    winner = ""  
    if state == "post":  
        if side["away"].get("winner"):  
            winner = "away"  
        elif side["home"].get("winner"):  
            winner = "home"  
        else:  
            winner = "tie"  
    return {  
        "id": str(e["id"]),  
        "date": when.date().isoformat(),  
        "away": side["away"]["team"]["displayName"],  
        "home": side["home"]["team"]["displayName"],  
        "matchup": f'{side["away"]["team"]["abbreviation"]} @ {side["home"]["team"]["abbreviation"]}',  
        "state": state,  
        "winner": winner,  
    }  
  
  
def main():  
    try:  
        with open(FILE) as f:  
            data = yaml.safe_load(f) or {}  
    except FileNotFoundError:  
        data = {}  
    picks = data.get("picks") or []  
    known = {str(p["id"]): p for p in picks if p.get("id")}  
  
    today = dt.datetime.now(ET).date()  
    start = today - dt.timedelta(days=14)  
    end = today + dt.timedelta(days=7)  
  
        for sport, path in LEAGUES.items():
        try:
            events = fetch(path, start, end)
        except Exception as ex:
            print(f"Could not fetch {sport}: {ex}")
            continue

