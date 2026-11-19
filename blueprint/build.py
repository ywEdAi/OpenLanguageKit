#!/usr/bin/env python3
"""Validate blueprint/profiles.json, blueprint/science-links.json and its English edition
science-links.en.json, then bundle blueprint/science.js.

    python3 blueprint/build.py

science.js is `window.KT_SCIENCE = {...}` (families, planning rules, and the label / evidenceStatus / first
limitation of every referenced pedagogy node) plus `window.KT_TRACK_PROFILES`. `KT_SCIENCE.en` holds the same
families / planning / nodes with the English text (the planner uses it when the plan is written in English);
everything outside `.en` is unchanged, so Chinese output and older consumers are unaffected. The English node
labels and limitations live in science-links.en.json because pedagogy/ is read, never written.
"""
import json
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent


def main():
    errors = []
    ped = {n['id']: n for n in json.loads((ROOT / 'pedagogy/graph.json').read_text())['nodes']}
    families = json.loads((ROOT / 'curriculum/primitives/primitives.json').read_text())['families']
    links = json.loads((HERE / 'science-links.json').read_text())
    profiles = json.loads((HERE / 'profiles.json').read_text())['tracks']

    used = set()
    for fam, items in links['families'].items():
        if fam not in families:
            errors.append(f'science-links: unknown family {fam}')
        for it in items:
            used.add(it['ped'])
    for fam in families:
        if fam not in links['families']:
            errors.append(f'science-links: family {fam} has no reference')
    for it in links['planning']:
        used.add(it['ped'])
    for pid in sorted(used):
        if pid not in ped:
            errors.append(f'science-links: {pid} is not in pedagogy/graph.json')

    # English edition: same families, rules, ped ids and list lengths; an English label for every node used.
    links_en = json.loads((HERE / 'science-links.en.json').read_text())
    cjk = re.compile(r'[\u3040-\u30ff\u3400-\u9fff\uff00-\uffef\u3000-\u303f]')
    warnings = []
    if links_en.get('basis') != links['basis']:
        errors.append('science-links.en: basis differs from science-links.json')
    if list(links_en.get('families', {})) != list(links['families']):
        errors.append('science-links.en: families differ from science-links.json')
    for fam, items in links['families'].items():
        en_items = links_en.get('families', {}).get(fam, [])
        if [it['ped'] for it in en_items] != [it['ped'] for it in items]:
            errors.append(f'science-links.en: family {fam} must list the same ped ids in the same order')
        for it in en_items:
            if set(it) != {'ped', 'note'} or not it['note'].strip() or cjk.search(it['note']):
                errors.append(f"science-links.en: family {fam} {it.get('ped')} needs an English note")
    if [(it['rule'], it['ped']) for it in links_en.get('planning', [])] != [(it['rule'], it['ped']) for it in links['planning']]:
        errors.append('science-links.en: planning must list the same rule / ped pairs in the same order')
    for it in links_en.get('planning', []):
        if not it.get('note', '').strip() or cjk.search(it['note']):
            errors.append(f"science-links.en: planning {it.get('rule')} {it.get('ped')} needs an English note")
    en_nodes = links_en.get('nodes', {})
    if set(en_nodes) != used:
        errors.append('science-links.en: nodes must be exactly the referenced ped ids; missing '
                      f'{sorted(used - set(en_nodes))}, extra {sorted(set(en_nodes) - used)}')
    for pid, n in en_nodes.items():
        if pid not in ped:
            continue
        zh_lim = (ped[pid].get('limitations') or [None])[0]
        if not n.get('label', '').strip() or cjk.search(n['label']):
            errors.append(f'science-links.en: node {pid} needs an English label')
        if bool(zh_lim) != bool(n.get('limitation')) or cjk.search(n.get('limitation') or ''):
            errors.append(f'science-links.en: node {pid} needs an English limitation exactly when the graph has one')
        if (n.get('zh') or {}).get('label') != ped[pid]['label'] or (n.get('zh') or {}).get('limitation') != zh_lim:
            warnings.append(f'science-links.en: {pid} label or first limitation changed in pedagogy/graph.json since it was translated; '
                            'update the English and its `zh` record')

    track_ids = set()
    for path in sorted((ROOT / 'curriculum').glob('*/tracks.json')):
        data = json.loads(path.read_text())
        for t in (data['tracks'] if isinstance(data, dict) else data):
            track_ids.add(t['id'])
    for tid in sorted(track_ids - set(profiles)):
        errors.append(f'profiles: track {tid} has no profile')
    for tid in sorted(set(profiles) - track_ids):
        errors.append(f'profiles: {tid} is not a track')
    for tid, p in profiles.items():
        if not set(p['ages']) <= {'5-7', '8-12', '13-17', 'adult'} or p['start'] not in ('zero', 'some'):
            errors.append(f'profiles: {tid} has an unknown age band or start')

    if errors:
        raise SystemExit('\n'.join(errors))

    nodes = {pid: {'label': ped[pid]['label'], 'kind': ped[pid]['kind'], 'evidenceStatus': ped[pid].get('evidenceStatus'),
                   'limitation': (ped[pid].get('limitations') or [None])[0]} for pid in sorted(used)}
    nodes_en = {pid: dict(nodes[pid], label=en_nodes[pid]['label'], limitation=en_nodes[pid].get('limitation')) for pid in sorted(used)}
    science = {'basis': links['basis'], 'families': links['families'], 'planning': links['planning'], 'nodes': nodes,
               'en': {'families': links_en['families'], 'planning': links_en['planning'], 'nodes': nodes_en}}
    (HERE / 'science.js').write_text(
        '/* generated by blueprint/build.py — do not edit */\nwindow.KT_SCIENCE = ' + json.dumps(science, ensure_ascii=False) +
        ';\nwindow.KT_TRACK_PROFILES = ' + json.dumps(profiles, ensure_ascii=False) + ';\n')
    for w in warnings:
        print('warning: ' + w)
    print(f'blueprint: {len(nodes)} learning-science nodes linked (zh + en), {len(profiles)} track profiles; 0 errors')


if __name__ == '__main__':
    main()
