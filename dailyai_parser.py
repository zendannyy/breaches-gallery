import json, urllib.request, collections

def parse_setup():
    """json parser for dailyai breach data"""
    url = "https://dailyai.com/wp-json/dailyai-cyber/v1/data"
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=30) as r:
        d = json.load(r)
    inc = d.get("inc") or []
    print("keys", d.keys())
    print("ully", d.get("ully"))
    print("inc", len(inc))
    return d, inc


def roleKey(x):
    if x.get("r") == "fully-autonomous":
        return "full"
    if x.get("r") == "directed-autonomous":
        return "directed"
    if x.get("r") == "augmented" and x.get("rt") == "directed-autonomous":
        return "mixed"
    return "augmented"


if __name__ == "__main__":
    d, inc = parse_setup()
    print("roles", collections.Counter(roleKey(x) for x in inc))
    print("years", collections.Counter((x.get("d") or "")[:4] for x in inc))
    agent = [x for x in inc if roleKey(x) in ("directed", "mixed")]
    print("agent filter all years", len(agent))
    print("agent filter 2026", sum(1 for x in agent if (x.get("d") or "").startswith("2026")))
    print("agent filter 2025-2026", sum(1 for x in agent if (x.get("d") or "")[:4] in ("2025", "2026")))
    print("2026 total count:", sum(1 for x in inc if (x.get("d") or "").startswith("2026")))
    print("agent directed total:", sum(1 for x in inc if roleKey(x) == "directed"))
    print("mixed agent use total:", sum(1 for x in inc if roleKey(x) == "mixed"))
    print("fully autonomous total:", sum(1 for x in inc if roleKey(x) == "full"))
    print("2026 directed+total:", sum(1 for x in inc if (x.get("d") or "").startswith("2026") and roleKey(x) in ("directed", "full")))
