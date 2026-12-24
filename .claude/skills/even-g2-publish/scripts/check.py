#!/usr/bin/env python3
"""store/*.md 의 '## 항목' 별 글자 수를 검사한다. 넘거나 비었으면 종료 코드 1."""
import re
import sys

LIMITS = {"name": 20, "tagline": 50, "description": 2000, "changelog": 500,
          "discord-title": 100, "discord-body": 2000, "release-notes": None}

bad = False
for path in sys.argv[1:]:
    try:
        with open(path, encoding="utf-8") as f:
            parts = re.split(r"^## (.+)$", f.read(), flags=re.M)[1:]
    except (OSError, UnicodeDecodeError) as error:
        print(f"파일을 읽을 수 없음\t{path}\t{error}")
        bad = True
        continue
    if not any(title.split()[0] in LIMITS for title in parts[::2]):
        print(f"확인 필요\t{path}\t검사할 '## 항목'이 없음")
        bad = True
    for title, body in zip(parts[::2], parts[1::2]):
        key, text = title.split()[0], body.strip()
        if key not in LIMITS:
            continue
        limit = LIMITS[key]
        if limit is None:
            size, limit, unit = len(text.splitlines()), 3, "줄"
        else:
            size, unit = len(text), "자"
        problem = not text or size > limit or "<" in text
        if key == "name" and "even" in text.lower():
            problem = True
        bad = bad or problem
        print(f"{'확인 필요' if problem else 'OK'}\t{title}\t{size}/{limit}{unit}")
if not sys.argv[1:]:
    sys.exit("사용법: check.py store/listing.md ...")
sys.exit(1 if bad else 0)
