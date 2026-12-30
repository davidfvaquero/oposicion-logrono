#!/usr/bin/env python3
"""Equilibra la posicion (A/B/C/D) de la clave correcta en los borradores.

Para cada borrador calcula el reparto de `a[0]` por posicion. Si alguna posicion
supera el 30 % de las preguntas del tema, permuta las opciones de preguntas
elegidas con un RNG de semilla fija hasta que el reparto quede equilibrado
(objetivo 22-28 % por posicion), recalculando `a` para que siga apuntando al
MISMO texto de opcion correcta.

No toca:
  * preguntas de respuesta multiple (`a` con mas de un indice);
  * preguntas cuyas opciones se refieren a otras («las dos anteriores»,
    «ambas», «a y b», «ninguna de las anteriores», «todas»...);
  * enunciado (`q`), explicacion (`e`), fuente (`src`) ni orden de ids.
Solo reescribe los campos `o` y `a` de las preguntas permutadas.

Uso:
    python3 herramientas/equilibrar_claves.py --dry-run
    python3 herramientas/equilibrar_claves.py
    python3 herramientas/equilibrar_claves.py --directorio /tmp/copia/borradores
"""

import argparse
import json
import random
import re
import sys
from collections import Counter
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[1]
BORRADORES = RAIZ / 'app' / 'packs' / 'borradores'

# Semilla fija: el resultado es siempre el mismo para el mismo fichero.
SEMILLA = 20261228
TOPE = 0.30          # ninguna posicion debe superar este porcentaje
TOPE_DURO = 0.35     # limite que jamas se acepta

# Opciones que remiten a otras opciones: permutarlas cambiaria su significado.
REFERENCIA = re.compile(
    r'\b('
    r'las dos anteriores|los dos anteriores|las anteriores|los anteriores'
    r'|ambas|ambos'
    r'|ninguna de las anteriores|ninguna de las opciones|ninguna|ninguno'
    r'|todas las anteriores|todas las opciones|todas|todos'
    r'|a y b|a\) y b\)|b y c|b\) y c\)|a, b y c'
    r')\b',
    re.IGNORECASE,
)


def ficheros(directorio):
    """Borradores {gen,esp}-NN.json, en orden alfabetico (gen antes que esp)."""
    return sorted(p for p in Path(directorio).glob('*.json')
                  if re.fullmatch(r'(gen|esp)-\d\d\.json', p.name))


def es_protegida(q):
    """Respuesta multiple o con opciones que se refieren a otras."""
    if len(q['a']) != 1:
        return True
    return any(REFERENCIA.search(opcion) for opcion in q['o'])


def reparto(preguntas, indices=None):
    """Cuenta cuantas claves caen en cada posicion (0-3)."""
    if indices is None:
        indices = range(len(preguntas))
    cuenta = Counter({0: 0, 1: 0, 2: 0, 3: 0})
    for i in indices:
        cuenta[preguntas[i]['a'][0]] += 1
    return cuenta


def objetivo(fijos, permutables):
    """Reparto objetivo: lo mas plano posible sin bajar de lo ya fijado."""
    metas = [fijos[p] for p in range(4)]
    for _ in range(permutables):
        # posicion menos cargada; empate -> la de menor indice (determinista)
        p = min(range(4), key=lambda k: (metas[k], k))
        metas[p] += 1
    return metas


def equilibrar(preguntas, nombre, rng):
    """Devuelve (nuevas_preguntas, numero_de_permutaciones)."""
    n = len(preguntas)
    protegidas = [es_protegida(q) for q in preguntas]
    fijos = reparto(preguntas, [i for i, q in enumerate(preguntas) if protegidas[i]])
    permutables = n - sum(protegidas)
    metas = objetivo(fijos, permutables)

    # Huecos disponibles por posicion, barajados para no sesgar el reparto.
    huecos = [p for p in range(4) for _ in range(metas[p] - fijos[p])]
    rng.shuffle(huecos)

    cambios = 0
    for i, q in enumerate(preguntas):
        if protegidas[i]:
            continue
        destino = huecos.pop()
        if q['a'][0] == destino:
            continue
        correcta = q['o'][q['a'][0]]
        otros = [o for j, o in enumerate(q['o']) if j != q['a'][0]]
        rng.shuffle(otros)
        q['o'] = otros[:destino] + [correcta] + otros[destino:]
        q['a'] = [destino]
        cambios += 1
    return preguntas, cambios, fijos, metas


def procesar(ruta, dry_run):
    """Procesa un borrador. Devuelve None si no hacia falta, o un informe."""
    original = ruta.read_text(encoding='utf-8')
    datos = json.loads(original)
    preguntas = datos['questions']
    n = len(preguntas)
    antes = reparto(preguntas)
    if max(antes.values()) / n <= TOPE:
        return None

    rng = random.Random(f'{SEMILLA}:{ruta.name}')
    _, cambios, fijos, metas = equilibrar(preguntas, ruta.name, rng)
    despues = reparto(preguntas)
    if max(despues.values()) / n > TOPE:
        print(f'  ERROR {ruta.name}: no se pudo bajar de {TOPE:.0%} '
              f'(fijas {dict(fijos)}, objetivo {metas}, resultado {dict(despues)})',
              file=sys.stderr)
        raise SystemExit(1)
    if max(despues.values()) / n > TOPE_DURO:
        print(f'  ERROR {ruta.name}: queda por encima del tope duro '
              f'{TOPE_DURO:.0%}: {dict(despues)}', file=sys.stderr)
        raise SystemExit(1)

    texto = json.dumps(datos, ensure_ascii=False, indent=2) + '\n'
    if not dry_run:
        ruta.write_text(texto, encoding='utf-8')
    return {'fichero': ruta.name, 'preguntas': n, 'cambios': cambios,
            'antes': dict(antes), 'despues': dict(despues)}


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument('--dry-run', action='store_true',
                        help='solo informa, no escribe los borradores')
    parser.add_argument('--directorio', default=str(BORRADORES),
                        help='carpeta de borradores (por defecto app/packs/borradores)')
    args = parser.parse_args(argv)

    rutas = ficheros(args.directorio)
    if not rutas:
        print(f'No hay borradores en {args.directorio}', file=sys.stderr)
        return 1

    informes = [r for r in (procesar(ruta, args.dry_run) for ruta in rutas) if r]
    for inf in informes:
        print(f"{inf['fichero']}: {inf['preguntas']} preguntas, "
              f"{inf['cambios']} permutadas, "
              f"{inf['antes']} -> {inf['despues']}")
    if not informes:
        print(f'Nada que hacer: {len(rutas)} borradores ya equilibrados.')
    elif args.dry_run:
        print(f'(dry-run) {len(informes)} borradores cambiarian; no se ha escrito nada.')
    else:
        print(f'{len(informes)} borradores equilibrados.')
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
