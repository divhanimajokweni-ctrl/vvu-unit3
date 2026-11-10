#!/usr/bin/env python3
"""
Decision-maker contact list for B2B outreach using Firecrawl SEARCH only.
No scraping (rate-limited/blocked). Extracts names/titles from search
result titles + descriptions. Outputs users.json + outreach_table.md.
"""

import json
import re
import time
import urllib.error
import urllib.parse
import urllib.request
from datetime import date
from pathlib import Path

FIRECRAWL_API_KEY = "fc-5733d87915e44a988eb3888f100ddd8f"
FIRECRAWL_BASE = "https://api.firecrawl.dev/v2"

HEADERS = {
    "Authorization": f"Bearer {FIRECRAWL_API_KEY}",
    "Content-Type": "application/json",
    "User-Agent": "Mozilla/5.0",
}

DECISION_TITLE_PATTERNS = [
    r"(?i)managing\s+director",
    r"(?i)chief\s+executive\s+officer",
    r"(?i)general\s+manager",
    r"(?i)head\s+of\s+digital\s+transformation",
    r"(?i)industry\s+4\.0",
    r"(?i)head\s+of\s+innovation",
    r"(?i)head\s+of\s+manufacturing",
    r"(?i)plant\s+manager",
    r"(?i)operations\s+director",
    r"(?i)head\s+of\s+it\b",
    r"(?i)chief\s+information\s+officer",
    r"(?i)head\s+of\s+data\s+&?\s*analytics",
    r"(?i)procurement\s+director",
    r"(?i)head\s+of\s+supply\s+chain",
    r"(?i)head\s+of\s+aftermarket",
    r"(?i)connected\s+services",
    r"(?i)telematics",
    r"(?i)board\s+of\s+directors",
    r"(?i)chairman",
    r"(?i)head\s+of\s+[a-z\s]+",  # catch-all for "Head of X"
]

COMPANIES = [
    "BMW Group South Africa",
    "Isuzu Motors South Africa",
    "Volkswagen Group Africa",
    "Toyota South Africa Motors",
    "Ford Motor Company of Southern Africa",
    "Kumba Iron Ore Sishen Mine",
    "De Beers Venetia Mine",
    "Garmin Southern Africa",
]

EMAIL_RE = re.compile(r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}")


def firecrawl_post(endpoint, payload):
    url = f"{FIRECRAWL_BASE}/{endpoint}"
    data = json.dumps(payload).encode("utf-8")
    req = urllib.request.Request(url, data=data, headers=HEADERS, method="POST")
    try:
        with urllib.request.urlopen(req, timeout=60) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as e:
        print(f"  [HTTP {e.code}] {endpoint}: {e.read().decode('utf-8', errors='ignore')[:200]}")
        return None
    except Exception as e:
        print(f"  [error] {endpoint}: {e}")
        return None


def firecrawl_search(query, limit=8):
    r = firecrawl_post("search", {"query": query, "limit": limit})
    if not r or not r.get("success"):
        return []
    return r.get("data", {}).get("web", [])


def looks_like_decision_maker(title):
    if not title:
        return False
    for pat in DECISION_TITLE_PATTERNS:
        if re.search(pat, title):
            return True
    return False


def extract_name_title_from_text(text):
    """Extract 'Name — Title' / 'Name Title' pairs from a block of text."""
    results = []
    lines = [l.strip() for l in text.splitlines() if l.strip()]
    for line in lines:
        # Name — Title
        m = re.match(r"^([A-Z][a-zA-Z'\.]+(?:\s[A-Z][a-zA-Z'\.]+){1,5})\s*(?:—|-|:|\|)\s*(.+)$", line)
        if m:
            name, title = m.group(1).strip(), m.group(2).strip()
            if looks_like_decision_maker(title) and len(name) < 60:
                results.append({"name": name, "title": title})
        # Title then Name
        m2 = re.match(r"^(Managing Director|Chief Executive Officer|General Manager|Head of [A-Za-z &]+|Director|CEO|CFO|CIO|Chairman|Head of Manufacturing|Head of Digital|Head of Supply Chain|Head of IT|Head of Aftermarket)\s+([A-Z][a-zA-Z'\.]+(?:\s[A-Z][a-zA-Z'\.]+){1,5})$", line, re.IGNORECASE)
        if m2:
            results.append({"name": m2.group(2).strip(), "title": m2.group(1).strip()})
    return results


def clean_name(name):
    name = re.sub(r"\s+", " ", name).strip()
    # Drop trailing punctuation
    name = name.rstrip(".,:;")
    return name


def main():
    all_contacts = []
    today = date.today().isoformat()

    # Per-company targeted search queries
    queries_by_company = {
        "BMW Group South Africa": [
            "BMW Group South Africa CEO managing director board directors leadership",
            "BMW South Africa P J van Binsbergen Herrström board of directors",
            "BMW Group South Africa (Pty) Ltd executive leadership",
        ],
        "Isuzu Motors South Africa": [
            "Isuzu Motors South Africa managing director executive leadership team",
            "Isuzu South Africa board of directors CEO",
        ],
        "Volkswagen Group Africa": [
            "Volkswagen Group Africa managing director executive leadership Uitenhage",
            "Volkswagen South Africa board directors CEO",
        ],
        "Toyota South Africa Motors": [
            "Toyota South Africa Motors managing director executive leadership",
            "Toyota South Africa board directors CEO president",
        ],
        "Ford Motor Company of Southern Africa": [
            "Ford Motor Company of Southern Africa managing director executive leadership",
            "Ford South Africa board directors CEO",
        ],
        "Kumba Iron Ore Sishen Mine": [
            "Kumba Iron Ore Sishen mine managing director general manager leadership",
            "Kumba Iron Ore executive committee board directors South Africa",
        ],
        "De Beers Venetia Mine": [
            "De Beers Venetia mine managing director general manager leadership",
            "De Beers Group executive committee board directors South Africa",
        ],
        "Garmin Southern Africa": [
            "Garmin Southern Africa managing director general manager leadership",
            "Garmin South Africa board directors country manager",
        ],
    }

    for company in COMPANIES:
        print(f"\n=== {company} ===", flush=True)
        contacts = []
        seen_keys = set()

        queries = queries_by_company.get(company, [f"{company} leadership executives management board directors"])
        for q in queries:
            print(f"  search: {q}", flush=True)
            results = firecrawl_search(q, limit=8)
            for r in results:
                title = r.get("title", "") or ""
                desc = r.get("description", "") or ""
                url = r.get("url", "") or ""

                combined = title + " " + desc

                # Extract name-title pairs from combined text
                for nt in extract_name_title_from_text(combined):
                    nm = clean_name(nt["name"])
                    tt = nt["title"].strip()
                    if not looks_like_decision_maker(tt) or len(nm) < 3 or len(nm) > 60:
                        continue
                    key = (company, nm.lower())
                    if key in seen_keys:
                        continue
                    seen_keys.add(key)
                    all_contacts.append({
                        "company": company,
                        "name": nm,
                        "title": tt,
                        "email": None,
                        "email_source": f"firecrawl_search — {url}",
                        "email_confidence": "unverified",
                        "linkedin": url if "linkedin.com" in url else None,
                        "region": "ZA",
                        "retrieved": today,
                    })
                    print(f"    + {nm} — {tt}", flush=True)

                # Also extract any emails from description
                for email in EMAIL_RE.findall(desc):
                    contacts.append({
                        "company": company,
                        "name": None,
                        "title": None,
                        "email": email,
                        "email_source": f"firecrawl_search — {url}",
                        "email_confidence": "published",
                        "linkedin": None,
                        "region": "ZA",
                        "retrieved": today,
                    })
            time.sleep(2)  # respect rate limit between queries

        # Deduplicate by (company, name)
        seen = set()
        deduped = []
        for c in all_contacts:
            if c["company"] != company:
                continue
            key = (c["name"] or c["email"] or "").lower()
            if key not in seen:
                seen.add(key)
                deduped.append(c)
        # Sort: verified > published > unverified
        priority = {"verified": 0, "published": 1, "unverified": 2}
        deduped.sort(key=lambda x: priority.get(x["email_confidence"], 2))
        deduped = deduped[:2]
        all_contacts = [c for c in all_contacts if c["company"] != company] + deduped
        print(f"  -> {len(deduped)} contacts kept", flush=True)
        time.sleep(2)

    # Rebuild list cleanly (only final per-company lists)
    final = []
    seen_company = set()
    for c in all_contacts:
        if c["company"] in seen_company:
            continue
        seen_company.add(c["company"])
    # Actually just use deduped per company already in all_contacts
    # Re-sort entire list
    final = sorted(all_contacts, key=lambda c: (c["company"], priority.get(c["email_confidence"], 2)))

    Path("users.json").write_text(json.dumps(final, indent=2, ensure_ascii=False))
    print(f"\nWrote {len(final)} contacts to users.json")

    rationale = {
        "BMW Group South Africa": "Plant efficiency, quality, CAPEX for automation/IoT at Rosslyn",
        "Isuzu Motors South Africa": "Plant throughput, supplier quality, continuous improvement",
        "Volkswagen Group Africa": "MES, IIoT, data analytics digital roadmap",
        "Toyota South Africa Motors": "Supplier performance, logistics, lean/TPM",
        "Ford Motor Company of Southern Africa": "Vehicle telematics, connected features, IT infrastructure",
        "Kumba Iron Ore Sishen Mine": "Mine digitization, predictive maintenance, OT/IT convergence",
        "De Beers Venetia Mine": "Processing plant efficiency, equipment uptime, automation",
        "Garmin Southern Africa": "Distribution tech, inventory systems, customer platforms",
    }
    table = ["| Company | Best contact | Role | Confidence | Why they're the buyer | Recommended first touch |",
             "|---|---|---|---|---|---|"]
    for c in final:
        name = c["name"] or "Not found"
        title = c["title"] or "Decision-maker"
        email = c["email"] or "Not available"
        conf = c["email_confidence"]
        company = c["company"]
        rat = rationale.get(company, "Operations/digital budget holder")
        first_touch = f"3-line value prop + case study; LinkedIn InMail referencing {company} goals"
        table.append(f"| {company} | {name} ({email}) | {title} | {conf} | {rat} | {first_touch} |")
    Path("outreach_table.md").write_text("\n".join(table) + "\n", encoding="utf-8")
    print("Wrote outreach_table.md")


if __name__ == "__main__":
    main()
