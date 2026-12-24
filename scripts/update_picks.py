import json
import datetime as dt
import urllib.request
from zoneinfo import ZoneInfo
import yaml

FILE = "_data/predictions.yml"
LEAGUES = {"NFL": "football/nfl"}
ET = ZoneInfo("America/New_York")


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
        for e in events:
            g = parse(e)
            p = known.get(g["id"])
            if p is None:
                if g["state"] != "pre":
                    continue  # only add games that haven't started
                p = {"id": g["id"], "sport": sport, "date": g["date"],
                     "matchup": g["matchup"], "away": g["away"], "home": g["home"],
                     "pick": "", "result": "pending"}
                picks.append(p)
                known[g["id"]] = p
            else:
                p["date"] = g["date"]
            if g["state"] == "post" and p.get("result") in ("pending", "", None):
                if p.get("pick") not in ("away", "home"):
                    p["result"] = "no pick"
                elif g["winner"] == "tie":
                    p["result"] = "tie"
                else:
                    p["result"] = "right" if p["pick"] == g["winner"] else "wrong"

    cutoff = (today - dt.timedelta(days=14)).isoformat()
    for p in picks:
        if (p.get("result") == "pending" and p.get("pick") not in ("away", "home")
                and str(p.get("date")) < cutoff):
            p["result"] = "no pick"

    picks.sort(key=lambda p: (str(p.get("date")), str(p.get("id"))), reverse=True)
    with open(FILE, "w") as f:
        yaml.safe_dump({"picks": picks}, f, sort_keys=False, allow_unicode=True)


if __name__ == "__main__":
    main()
