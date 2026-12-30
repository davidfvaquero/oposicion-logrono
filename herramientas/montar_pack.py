#!/usr/bin/env python3
"""Monta los 40 borradores: gen-01 a gen-08 (General 1-8) y esp-01 a esp-32.

Cada borrador sigue tema-00.ejemplo.json (solo plantilla, no se monta).
Uso: python3 herramientas/montar_pack.py [--directorio app/packs]
Solo se escriben los dos archivos finales si todos los borradores son válidos;
ambos se escriben en temporal y se sustituyen como una sola operación.
"""
import argparse
import json
import os
from pathlib import Path
import random
import re
import sys
import tempfile

from validar_pack import FORMATO, ROOT, TEMAS, cargar_json, validar


def titulos_temario():
    """Devuelve {tema: título} leyendo el resumen del anexo, si está disponible."""
    try:
        lineas = (ROOT / 'docs/temario-anexo.txt').read_text(encoding='utf-8').splitlines()
    except OSError:
        return {}
    titulos = {}
    bloque = None
    actual = None
    for linea in lineas:
        limpia = linea.strip()
        if limpia.startswith('Bloque I.'):
            bloque, actual = 'General', None
            continue
        if limpia.startswith('Bloque II.'):
            bloque, actual = 'Especifico', None
            continue
        if not limpia or bloque is None:
            continue
        numero = re.match(r'^(\d+)\.\s+(.+)$', limpia)
        if numero:
            actual = f'{bloque} {int(numero.group(1))}'
            titulos[actual] = numero.group(2).strip()
        elif actual and linea[:1].isspace() and len(titulos[actual]) < 200:
            titulos[actual] += ' ' + limpia
    return {t: v for t, v in titulos.items() if t in TEMAS}


# Títulos breves propios basados en docs/temario-anexo.txt, en orden del anexo.
TITULOS_CORTOS = [
    'Constitución española', 'Organización del Estado', 'Estatuto de Autonomía de La Rioja',
    'Entidades locales y municipio', 'Gobierno de municipios de gran población',
    'Función pública local', 'Procedimiento administrativo y sanciones', 'Prevención de riesgos laborales',
    'Mantenimiento de instalaciones', 'Instalaciones eléctricas de interior',
    'Baja tensión en locales de pública concurrencia', 'Instalaciones solares fotovoltaicas',
    'Telecomunicaciones y sistemas de edificios', 'Grupos generadores y electrógenos',
    'Componentes eléctricos de baja tensión', 'Medida de parámetros eléctricos',
    'Fundamentos de iluminación', 'Alumbrado interior y exterior',
    'Baterías y alimentación ininterrumpida', 'Ascensores y montacargas',
    'Seguridad de utilización y accesibilidad', 'Agua de consumo humano',
    'Suministro y evacuación de aguas', 'Calefacción y agua caliente',
    'Mantenimiento de climatización y ACS', 'Instalaciones solares térmicas',
    'Prevención de la legionelosis', 'Confort y tratamiento del aire',
    'Climatización y ventilación', 'Combustibles gaseosos y líquidos',
    'Equipos a presión', 'Prevención y riesgo eléctrico',
    'Protección civil y autoprotección', 'Instalaciones de protección contra incendios',
    'Evacuación y protección contra incendios', 'Mecánica, cerrajería y metalistería',
    'Soldadura eléctrica y con llama', 'Contabilización de consumos',
    'Automatización y control de edificios', 'Informática aplicada al mantenimiento',
]


def construir_plan(titulos):
    """Plan de 20 semanas, dos temas por semana y repaso cada cuatro.

    No lleva fechas: la app las calcula a partir de la fecha de examen que
    fija la persona usuaria. Sin fecha, el plan se muestra sin días.
    """
    semanas = []
    for indice in range(20):
        temas = TEMAS[indice * 2:indice * 2 + 2]
        tareas = []
        for posicion, tema in enumerate(temas, 1):
            titulo = titulos.get(tema, tema)
            tareas.append({'id': f'p-w{indice + 1:02d}-e{posicion}',
                           'text': f'Estudiar: {titulo}'})
            tareas.append({'id': f'p-w{indice + 1:02d}-p{posicion}',
                           'text': f'Practicar 20 preguntas de {tema}'})
        if (indice + 1) % 4 == 0:
            tareas.append({'id': f'p-w{indice + 1:02d}-r',
                           'text': f'Repaso de las semanas {indice - 2}-{indice + 1}: fallos, tarjetas y simulacro {indice // 4 + 1}'})
        semanas.append({'title': f'Semana {indice + 1} · ' + ' y '.join(temas), 'tasks': tareas})
    puntos = [{'week': 4 * n, 'label': f'Simulacro {n} tras la semana {4 * n}', 'set': n}
              for n in range(1, 6)]
    md = ('El plan reparte los 40 temas en veinte semanas: dos temas por semana.\n'
          'Cada tema lleva dos tareas, estudiarlo y practicar sus 20 preguntas.\n'
          'Cada cuatro semanas hay un repaso de lo anterior y un simulacro de control.\n'
          'Las fechas salen de la fecha de examen que fijes en Inicio: la semana 20 termina ese día.\n'
          'Si cambias la fecha, las semanas se recolocan solas.\n'
          'Sin fecha de examen el plan no muestra días, para no inventar un calendario.\n'
          'Puedes añadir tus propias tareas abajo y marcar lo que ya llevas hecho.\n')
    return {'weeks': semanas, 'checkpoints': puntos, 'md': md}


def nombre_borrador(numero):
    """Nombre del borrador: gen-NN para la parte general y esp-NN para la específica."""
    return f'gen-{numero:02}.json' if numero <= 8 else f'esp-{numero - 8:02}.json'


def construir(directorio):
    pack = {
        'format': FORMATO, 'id': 'oposicion-fp2',
        'name': 'Oposición Técnico Especialista FP II · Logroño',
        'short': 'FP II · Logroño', 'vendor': 'Ayuntamiento de Logroño',
        'version': '1', 'lang': 'es',
        # 70 evaluables (18 general + 52 específica) y 5 de reserva (1 + 4):
        # el 75/25 de las bases se aplica a las cuestiones iniciales.
        'exam': {'questions': 75, 'minutes': 80, 'reserve': 5, 'pass': 50, 'target': 70,
                 'note': '70 preguntas evaluables: 18 general y 52 específica; 5 de reserva (1 general y 4 específica). Los errores no restan.'},
        'domains': [{'k': 'GEN', 'n': 'Parte general', 'w': 25},
                    {'k': 'ESP', 'n': 'Parte específica', 'w': 75}],
        'sets': [], 'sources': {}, 'questions': [], 'guide': [], 'cues': [],
        'plan': construir_plan(titulos_temario()),
    }
    errores = []
    for i, tema in enumerate(TEMAS, 1):
        path = directorio / 'borradores' / nombre_borrador(i)
        try:
            data = cargar_json(path)
        except (OSError, ValueError) as exc:
            errores.append(f'{path}: {exc}')
            continue
        if not isinstance(data, dict):
            errores.append(f'{path}: debe ser un objeto')
            continue
        for key in ('questions', 'guide', 'cues'):
            values = data.get(key)
            if not isinstance(values, list):
                errores.append(f'{path}: {key} debe ser una lista')
                continue
            for item in values:
                if not isinstance(item, dict) or item.get('t') != tema:
                    errores.append(f'{path}: cada elemento de {key} debe tener t = {tema!r}')
                pack[key].append(item)
        sources = data.get('sources', {})
        if not isinstance(sources, dict):
            errores.append(f'{path}: sources debe ser un objeto')
        else:
            for key, value in sources.items():
                if key in pack['sources'] and pack['sources'][key] != value:
                    errores.append(f'{path}: fuente {key!r} tiene definiciones distintas')
                pack['sources'][key] = value
    if errores:
        return None, errores, []
    pack['topics'] = [
        {'k': tema, 'n': titulo, 'd': 'GEN' if tema.startswith('General ') else 'ESP',
         'count': sum(isinstance(q, dict) and q.get('t') == tema for q in pack['questions'])}
        for tema, titulo in zip(TEMAS, TITULOS_CORTOS, strict=True)
    ]
    rng = random.Random(20261221)
    usos = {q['id']: 0 for q in pack['questions'] if isinstance(q, dict) and texto_id(q)}
    grupos = {d: [q['id'] for q in pack['questions'] if isinstance(q, dict) and texto_id(q) and q.get('d') == d] for d in ('GEN', 'ESP')}
    plan = [('GEN', 18), ('ESP', 52), ('GEN', 1), ('ESP', 4)]
    for n in range(1, 11):
        seleccion = []
        for d, cantidad in plan:
            candidatos = [i for i in grupos[d] if i not in seleccion]
            rng.shuffle(candidatos)
            candidatos.sort(key=lambda ident: usos[ident])
            elegidos = candidatos[:cantidad]
            for ident in elegidos:
                usos[ident] += 1
            seleccion.extend(elegidos)
        evaluables = seleccion[:-5]
        reserva = seleccion[-5:]
        rng.shuffle(evaluables)
        pack['sets'].append({'n': n, 'label': f'Simulacro {n}', 'note': 'Las últimas 5 preguntas son de reserva.',
                             'reserved': False, 'questionIds': evaluables + reserva})
    errores, avisos, _ = validar(pack)
    if errores:
        return None, errores, avisos
    return pack, [], avisos


def texto_id(item):
    return isinstance(item.get('id'), str) and bool(item['id'].strip())


def escribir(directorio, valores):
    """Escribe todos los archivos en temporal y los sustituye juntos.

    Si una sustitución falla, deja los archivos anteriores intactos.
    """
    directorio.mkdir(parents=True, exist_ok=True)
    previos = {nombre: (directorio / nombre).read_bytes() if (directorio / nombre).exists() else None
               for nombre, _ in valores}
    temporales = []
    try:
        for nombre, valor in valores:
            fd, ruta = tempfile.mkstemp(prefix=nombre + '.', suffix='.tmp', dir=directorio)
            with os.fdopen(fd, 'w', encoding='utf-8') as f:
                f.write(json.dumps(valor, ensure_ascii=False, indent=2) + '\n')
            temporales.append((ruta, directorio / nombre))
    except OSError:
        for ruta, _ in temporales:
            Path(ruta).unlink(missing_ok=True)
        raise
    sustituidos = []
    try:
        for ruta, destino in temporales:
            os.replace(ruta, destino)
            sustituidos.append(destino)
    except OSError:
        for destino in sustituidos:
            anterior = previos[destino.name]
            if anterior is None:
                destino.unlink(missing_ok=True)
            else:
                destino.write_bytes(anterior)
        for ruta, _ in temporales:
            Path(ruta).unlink(missing_ok=True)
        raise


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--directorio', type=Path, default=ROOT / 'app/packs', help='Directorio de packs que contiene borradores/')
    args = parser.parse_args()
    pack, errores, avisos = construir(args.directorio)
    for aviso in avisos:
        print(f'AVISO: {aviso}', file=sys.stderr)
    if errores:
        for error in errores:
            print(f'ERROR: {error}', file=sys.stderr)
        return 1
    index = [{'id': pack['id'], 'name': pack['name'], 'short': pack['short'],
              'file': 'packs/oposicion-fp2.json', 'questions': len(pack['questions'])}]
    try:
        escribir(args.directorio, [('oposicion-fp2.json', pack), ('index.json', index)])
    except OSError as exc:
        print(f'ERROR al escribir: {exc}', file=sys.stderr)
        return 1
    print(f'Montadas {len(pack["questions"])} preguntas y {len(pack["sets"])} simulacros en {args.directorio}')
    return 0


if __name__ == '__main__':
    sys.exit(main())
