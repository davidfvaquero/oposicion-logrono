#!/usr/bin/env python3
"""Valida un pack de oposición; los avisos no impiden publicarlo.

Los errores bloquean la publicación. Los avisos señalan contenido dudoso
(duplicados, opciones regaladas, respuestas siempre en la opción más larga)
y se agrupan por bloque para que la lista sea legible.
"""
import argparse
import collections
import json
import math
from pathlib import Path
import re
import sys
import unicodedata

ROOT = Path(__file__).resolve().parents[1]
TEMAS = [f'General {i}' for i in range(1, 9)] + [f'Especifico {i}' for i in range(1, 33)]
FORMATO = 'oposicion-pack/1'


def texto(valor):
    return isinstance(valor, str) and bool(valor.strip())


def normalizar(valor):
    return ''.join(c for c in unicodedata.normalize('NFKD', valor.casefold()) if not unicodedata.combining(c))


def es_entero(valor):
    return type(valor) is int


def es_numero(valor):
    return type(valor) in (int, float) and math.isfinite(valor)


def cargar_json(ruta):
    """Lee JSON rechazando NaN e Infinity, que Python acepta pero JSON no."""
    def rechazar(constante):
        raise ValueError(f'constante JSON no válida: {constante}')
    return json.loads(Path(ruta).read_text(encoding='utf-8'), parse_constant=rechazar)


def validar(pack):
    errores, avisos = [], []
    if not isinstance(pack, dict):
        return ['El pack debe ser un objeto JSON'], [], {}
    if pack.get('format') != FORMATO:
        errores.append(f'format debe ser {FORMATO}')
    for key in ('id', 'name', 'short'):
        if not texto(pack.get(key)):
            errores.append(f'{key}: texto obligatorio')
    for key in ('questions', 'guide', 'cues', 'domains', 'sets'):
        if not isinstance(pack.get(key), list):
            errores.append(f'{key}: debe ser una lista')
    sources = pack.get('sources')
    if not isinstance(sources, dict):
        errores.append('sources: debe ser un objeto')
        sources = {}

    exam = pack.get('exam')
    exam_questions = None
    if not isinstance(exam, dict):
        errores.append('exam: debe ser un objeto')
    else:
        for field in ('questions', 'minutes'):
            if not es_entero(exam.get(field)) or exam[field] <= 0:
                errores.append(f'exam.{field}: debe ser un entero positivo')
        reserve = exam.get('reserve')
        if not es_entero(reserve):
            errores.append('exam.reserve: debe ser un entero mayor o igual que 0')
        elif isinstance(reserve, int) and reserve < 0:
            errores.append('exam.reserve: debe ser un entero mayor o igual que 0')
        elif isinstance(reserve, int) and es_entero(exam.get('questions')) and reserve >= exam['questions']:
            errores.append('exam.reserve: debe ser menor que exam.questions')
        for field in ('pass', 'target'):
            if not es_entero(exam.get(field)) or not 0 <= exam[field] <= 100:
                errores.append(f'exam.{field}: debe ser un entero entre 0 y 100')
        if es_entero(exam.get('pass')) and es_entero(exam.get('target')) and exam['pass'] > exam['target']:
            errores.append('exam.pass no puede ser mayor que exam.target')
        if es_entero(exam.get('questions')):
            exam_questions = exam['questions']

    domains = pack.get('domains')
    if isinstance(domains, list):
        keys = set()
        for i, domain in enumerate(domains):
            if (not isinstance(domain, dict) or not texto(domain.get('k')) or not texto(domain.get('n'))
                    or not es_numero(domain.get('w')) or domain['w'] <= 0):
                errores.append(f'domains[{i}]: requiere k, n y w (número finito mayor que 0)')
            else:
                keys.add(domain['k'])
        if keys != {'GEN', 'ESP'}:
            errores.append('domains: se requieren los dominios GEN y ESP')
    for key, source in sources.items():
        if not isinstance(source, dict) or not texto(source.get('name')):
            errores.append(f'sources[{key!r}]: name obligatorio')

    counts = collections.Counter()
    answers = collections.Counter()
    por_tema = collections.defaultdict(list)
    stems = collections.defaultdict(list)
    ids = set()
    for i, q in enumerate(pack.get('questions', []) if isinstance(pack.get('questions'), list) else []):
        if not isinstance(q, dict):
            errores.append(f'questions[{i}]: debe ser un objeto')
            continue
        label = f'pregunta {q.get("id", i)}'
        ident = q.get('id')
        if not texto(ident):
            errores.append(f'{label}: id obligatorio')
        elif ident in ids:
            errores.append(f'{label}: id duplicado')
        else:
            ids.add(ident)
        tema = q.get('t')
        if tema not in TEMAS:
            errores.append(f'{label}: tema inválido {tema!r}')
        else:
            counts[tema] += 1
            if q.get('d') != ('GEN' if tema.startswith('General ') else 'ESP'):
                errores.append(f'{label}: dominio incoherente con {tema}')
        src = q.get('src')
        if not texto(src):
            errores.append(f'{label}: src obligatorio')
        elif src not in sources:
            errores.append(f'{label}: src {src!r} no está en sources')
        for field in ('q', 'e'):
            value = q.get(field)
            if not texto(value):
                errores.append(f'{label}: {field} obligatorio')
            elif len(value) > 300:
                avisos.append(f'{label}: {field} supera 300 caracteres; posible copia de PDF')
        if texto(q.get('q')) and tema in TEMAS:
            stems[normalizar(' '.join(q['q'].split()))].append(ident or label)
        if texto(q.get('e')) and not 1 <= len(q['e'].splitlines()) <= 3:
            errores.append(f'{label}: e debe tener entre 1 y 3 líneas')
        opts = q.get('o')
        if not isinstance(opts, list) or len(opts) != 4 or any(not texto(o) for o in opts):
            errores.append(f'{label}: se requieren exactamente 4 opciones no vacías')
        else:
            norm = [normalizar(' '.join(o.split())) for o in opts]
            if len(set(norm)) != 4:
                errores.append(f'{label}: opciones duplicadas')
            if any(re.search(r'\btodas\s+las\s+anteriores\b|\bningun[ao]s?\b', o) for o in norm):
                errores.append(f'{label}: opción prohibida (todas las anteriores/ninguna)')
        a = q.get('a')
        if not isinstance(a, list) or len(a) != 1 or type(a[0]) is not int or not 0 <= a[0] <= 3:
            errores.append(f'{label}: a debe contener un único índice entre 0 y 3')
        else:
            answers[a[0]] += 1
            if isinstance(opts, list) and len(opts) == 4 and tema in TEMAS:
                por_tema[tema].append({'ident': ident, 'opts': [o for o in opts if texto(o)], 'a': a[0]})

    topics = pack.get('topics')
    if not isinstance(topics, list):
        errores.append('topics: debe ser una lista de 40 temas')
    else:
        vistos = set()
        for i, topic in enumerate(topics):
            if not isinstance(topic, dict):
                errores.append(f'topics[{i}]: debe ser un objeto')
                continue
            tema = topic.get('k')
            if not isinstance(tema, str) or tema not in TEMAS:
                errores.append(f'topics[{i}]: k inválido {tema!r}')
                continue
            if tema in vistos:
                errores.append(f'topics[{i}]: k duplicado {tema!r}')
            vistos.add(tema)
            if not texto(topic.get('n')):
                errores.append(f'topics[{i}]: n obligatorio')
            if topic.get('d') != ('GEN' if tema.startswith('General ') else 'ESP'):
                errores.append(f'topics[{i}]: dominio incoherente con {tema}')
            if not es_entero(topic.get('count')) or topic['count'] != counts[tema]:
                errores.append(f'topics[{i}]: count debe coincidir con las {counts[tema]} preguntas de {tema}')
        if vistos != set(TEMAS) or len(topics) != len(TEMAS):
            errores.append('topics: deben figurar los 40 temas exactamente una vez')

    sets = pack.get('sets')
    if isinstance(sets, list):
        if not sets:
            errores.append('sets: el pack debe traer al menos un simulacro')
        vistos = set()
        for i, group in enumerate(sets):
            if not isinstance(group, dict):
                errores.append(f'sets[{i}]: debe ser un objeto')
                continue
            if not es_entero(group.get('n')) or group['n'] <= 0:
                errores.append(f'sets[{i}]: n debe ser un entero positivo')
            elif group['n'] in vistos:
                errores.append(f'sets[{i}]: n duplicado')
            else:
                vistos.add(group['n'])
            if not texto(group.get('label')):
                errores.append(f'sets[{i}]: label obligatorio')
            if 'reserved' in group and type(group['reserved']) is not bool:
                errores.append(f'sets[{i}]: reserved debe ser booleano')
            members = group.get('questionIds')
            if not isinstance(members, list) or any(not texto(x) for x in members):
                errores.append(f'sets[{i}]: questionIds debe ser una lista de ids')
                continue
            if exam_questions is not None and len(members) != exam_questions:
                errores.append(f'sets[{i}]: questionIds debe contener {exam_questions} ids; tiene {len(members)}')
            if len(set(members)) != len(members):
                errores.append(f'sets[{i}]: ids repetidos')
            for ident in members:
                if ident not in ids:
                    errores.append(f'sets[{i}]: pregunta desconocida {ident!r}')

    for pos, n in sorted(answers.items()):
        if n / sum(answers.values()) > .35:
            avisos.append(f'Índice {pos}: {n}/{sum(answers.values())} supera el 35 %')

    for stem, ids_stem in stems.items():
        if len(ids_stem) > 1:
            avisos.append(f'Enunciado repetido: {", ".join(str(x) for x in ids_stem)}')

    # Avisos de contenido agrupados por bloque: no bloquean, pero señalan
    # preguntas que se aciertan sin estudiar (revisión de datos, 22-12-2026).
    for tema in TEMAS:
        grupo = por_tema.get(tema, [])
        if not grupo:
            continue
        larga = 0
        regaladas = 0
        for item in grupo:
            opts = item['opts']
            if len(opts) != 4:
                continue
            longitudes = [len(o) for o in opts]
            if longitudes[item['a']] == max(longitudes) and longitudes.count(max(longitudes)) == 1:
                larga += 1
            if sum(1 for o in opts if re.match(r'^(solo|nunca|nada)\b', normalizar(o.strip()))) >= 2:
                regaladas += 1
        if larga / len(grupo) > .35:
            avisos.append(f'{tema}: la correcta es la opción más larga en {larga}/{len(grupo)} preguntas')
        if regaladas / len(grupo) > .15:
            avisos.append(f'{tema}: {regaladas}/{len(grupo)} preguntas con dos o más distractores «Solo/Nunca/Nada»')

    guides = collections.Counter()
    cues = collections.Counter()
    for kind, counter in [('guide', guides), ('cues', cues)]:
        entries = pack.get(kind, [])
        if not isinstance(entries, list):
            continue
        for i, item in enumerate(entries):
            if not isinstance(item, dict):
                errores.append(f'{kind}[{i}]: debe ser un objeto')
                continue
            tema = item.get('t')
            if tema not in TEMAS:
                errores.append(f'{kind}[{i}]: tema inválido {tema!r}')
                continue
            counter[tema] += 1
            if item.get('d') != ('GEN' if tema.startswith('General ') else 'ESP'):
                errores.append(f'{kind}[{i}]: dominio incoherente con {tema}')
            if kind == 'guide':
                if not texto(item.get('id')) or not texto(item.get('title')) or not texto(item.get('md')):
                    errores.append(f'{kind}[{i}]: id, title y md son obligatorios')
                elif not 8 <= len(item['md'].splitlines()) <= 20:
                    errores.append(f'{kind}[{i}]: md debe tener entre 8 y 20 líneas')
            elif any(not texto(item.get(k)) for k in ('cue', 'ans', 'trap')):
                errores.append(f'{kind}[{i}]: cue, ans y trap son obligatorios')
    for tema in TEMAS:
        if counts[tema] < 20:
            errores.append(f'{tema}: {counts[tema]} preguntas; mínimo 20')
        if guides[tema] != 1:
            errores.append(f'{tema}: {guides[tema]} guías; se requiere 1')
        if cues[tema] < 5:
            errores.append(f'{tema}: {cues[tema]} tarjetas; mínimo 5')
    return errores, avisos, counts


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('archivo', nargs='?', type=Path, default=ROOT / 'app/packs/oposicion-fp2.json')
    args = parser.parse_args()
    try:
        pack = cargar_json(args.archivo)
    except (OSError, ValueError) as exc:
        print(f'Error al leer {args.archivo}: {exc}', file=sys.stderr)
        return 1
    errores, avisos, counts = validar(pack)
    for tema in TEMAS:
        print(f'{tema}: {counts.get(tema, 0)} preguntas')
    for aviso in avisos:
        print(f'AVISO: {aviso}')
    for error in errores:
        print(f'ERROR: {error}', file=sys.stderr)
    print(f'{len(errores)} errores; {len(avisos)} avisos')
    return bool(errores)


if __name__ == '__main__':
    sys.exit(main())
