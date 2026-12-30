import copy
import json
import math
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'herramientas'))

import equilibrar_claves  # noqa: E402
from montar_pack import nombre_borrador  # noqa: E402
from validar_pack import FORMATO, validar  # noqa: E402


def banco_sintetico():
    """Pack completo y válido de 40 temas, para mutarlo en cada prueba."""
    questions = []
    for i in range(1, 41):
        d = 'GEN' if i <= 8 else 'ESP'
        tema = f'General {i}' if i <= 8 else f'Especifico {i - 8}'
        p = 'g' if i <= 8 else 'e'
        for j in range(20):
            questions.append({'id': f'{p}{i:02d}-q{j:02}', 'd': d, 't': tema,
                              'q': f'Pregunta {i}-{j}', 'o': ['Una', 'Dos', 'Tres', 'Cuatro'],
                              'a': [j % 4], 'e': 'Explicación propia.', 'src': 'Documento'})
    guide = [{'id': f'guia-{i}', 'title': t, 'd': 'GEN' if i <= 8 else 'ESP', 't': t,
              'md': '\n'.join('Línea propia' for _ in range(8))}
             for i, t in enumerate([f'General {n}' for n in range(1, 9)] + [f'Especifico {n}' for n in range(1, 33)], 1)]
    cues = [{'d': 'GEN' if i <= 8 else 'ESP', 't': t, 'cue': 'Pista', 'ans': 'Respuesta', 'trap': 'Trampa'}
            for i, t in enumerate([f'General {n}' for n in range(1, 9)] + [f'Especifico {n}' for n in range(1, 33)], 1)
            for _ in range(5)]
    ids = [q['id'] for q in questions]
    sets = []
    for n in range(1, 11):
        seleccion = ids[(n - 1) * 8:][:75] * 2
        sets.append({'n': n, 'label': f'Simulacro {n}', 'questionIds': seleccion[:75]})
    return {'format': FORMATO, 'id': 'oposicion-fp2', 'name': 'Nombre', 'short': 'Corto',
            'exam': {'questions': 75, 'minutes': 80, 'reserve': 5, 'pass': 50, 'target': 70},
            'domains': [{'k': 'GEN', 'n': 'Parte general', 'w': 25}, {'k': 'ESP', 'n': 'Parte específica', 'w': 75}],
            'sources': {'Documento': {'name': 'Documento'}},
            'sets': sets, 'questions': questions, 'guide': guide, 'cues': cues,
            'topics': [{'k': t, 'n': f'Título {t}', 'd': 'GEN' if t.startswith('General ') else 'ESP', 'count': 20}
                       for t in [f'General {n}' for n in range(1, 9)] + [f'Especifico {n}' for n in range(1, 33)]]}


def errores(pack):
    return validar(pack)[0]


class ReglasObligatorias(unittest.TestCase):
    def setUp(self):
        self.pack = banco_sintetico()
        self.assertEqual(errores(self.pack), [], 'el banco base debe ser válido')

    def mutar(self, fn):
        pack = copy.deepcopy(self.pack)
        fn(pack)
        return errores(pack)

    def test_topics_incoherentes_se_rechazan(self):
        mutaciones = [
            lambda p: p.pop('topics'),
            lambda p: p.__setitem__('topics', {}),
            lambda p: p['topics'].pop(),
            lambda p: p['topics'].append(copy.deepcopy(p['topics'][0])),
            lambda p: p['topics'][0].__setitem__('k', 'desconocido'),
            lambda p: p['topics'][0].__setitem__('n', '  '),
            lambda p: p['topics'][0].__setitem__('d', 'ESP'),
            lambda p: p['topics'][0].__setitem__('count', 19),
            lambda p: p['topics'][0].__setitem__('count', True),
            lambda p: p['questions'][0].__setitem__('t', 'desconocido'),
        ]
        for mutacion in mutaciones:
            with self.subTest(mutacion=mutacion):
                self.assertTrue(self.mutar(mutacion))

    def test_exam_questions_nan(self):
        self.assertTrue(any('exam.questions' in e for e in self.mutar(lambda p: p['exam'].__setitem__('questions', math.nan))))

    def test_exam_peso_infinito(self):
        self.assertTrue(any('domains[0]' in e for e in self.mutar(lambda p: p['domains'][0].__setitem__('w', math.inf))))

    def test_exam_no_entero(self):
        self.assertTrue(any('exam.minutes' in e for e in self.mutar(lambda p: p['exam'].__setitem__('minutes', 80.5))))

    def test_exam_sin_reserva(self):
        self.assertTrue(any('exam.reserve' in e for e in self.mutar(lambda p: p['exam'].pop('reserve'))))

    def test_exam_reserva_mayor_que_preguntas(self):
        self.assertTrue(any('exam.reserve' in e for e in self.mutar(lambda p: p['exam'].__setitem__('reserve', 75))))

    def test_formato_antiguo(self):
        self.assertTrue(any('format' in e for e in self.mutar(lambda p: p.__setitem__('format', 'cert-pack/1'))))

    def test_sin_simulacros(self):
        self.assertTrue(any('sets' in e for e in self.mutar(lambda p: p.__setitem__('sets', []))))

    def test_simulacro_sin_question_ids(self):
        self.assertTrue(any('questionIds' in e for e in self.mutar(lambda p: p['sets'][0].pop('questionIds'))))

    def test_simulacro_con_menos_ids(self):
        self.assertTrue(any('questionIds' in e for e in self.mutar(lambda p: p['sets'][0].__setitem__('questionIds', p['sets'][0]['questionIds'][:70]))))

    def test_simulacro_con_id_desconocido(self):
        self.assertTrue(any('desconocida' in e for e in self.mutar(lambda p: p['sets'][0]['questionIds'].__setitem__(0, 'no-existe'))))

    def test_simulacro_sin_label(self):
        self.assertTrue(any('label' in e for e in self.mutar(lambda p: p['sets'][0].pop('label'))))

    def test_id_duplicado(self):
        self.assertTrue(any('duplicado' in e for e in self.mutar(lambda p: p['questions'].append(copy.deepcopy(p['questions'][0])))))

    def test_fuente_sin_name(self):
        self.assertTrue(any('sources' in e for e in self.mutar(lambda p: p['sources'].__setitem__('Documento', {}))))

    def test_opciones_duplicadas(self):
        self.assertTrue(any('opciones duplicadas' in e for e in self.mutar(lambda p: p['questions'][0]['o'].__setitem__(1, 'Una'))))

    def test_indice_fuera_de_rango(self):
        self.assertTrue(any('índice entre 0 y 3' in e for e in self.mutar(lambda p: p['questions'][0].__setitem__('a', [4]))))

    def test_aviso_duplicado_de_enunciado(self):
        pack = copy.deepcopy(self.pack)
        pack['questions'][1]['q'] = pack['questions'][0]['q']
        avisos = validar(pack)[1]
        self.assertTrue(any('Enunciado repetido' in a for a in avisos), avisos)

    def test_tarjetas_de_mas_son_validas(self):
        def anadir(pack):
            pack['cues'].extend({'d': 'GEN', 't': 'General 1', 'cue': f'Pista {n}',
                                 'ans': 'Respuesta', 'trap': 'Trampa'} for n in range(3))
        self.assertEqual(self.mutar(anadir), [])

    def test_tarjetas_de_menos_no_valen(self):
        errores = self.mutar(lambda p: p['cues'].pop(0))
        self.assertTrue(any('tarjetas' in e for e in errores), errores)

    def test_guia_de_veinte_lineas_es_valida(self):
        def alargar(pack):
            pack['guide'][0]['md'] = '\n'.join('Línea propia' for _ in range(20))
        self.assertEqual(self.mutar(alargar), [])

    def test_guia_de_veintiuna_lineas_no_vale(self):
        def alargar(pack):
            pack['guide'][0]['md'] = '\n'.join('Línea propia' for _ in range(21))
        self.assertTrue(any('8 y 20 líneas' in e for e in self.mutar(alargar)))


class CliYMontaje(unittest.TestCase):
    def test_json_con_nan_no_se_lee(self):
        with tempfile.TemporaryDirectory() as tmp:
            ruta = Path(tmp) / 'pack.json'
            ruta.write_text('{"exam": {"questions": NaN}}', encoding='utf-8')
            result = subprocess.run([sys.executable, str(ROOT / 'herramientas/validar_pack.py'), str(ruta)],
                                    capture_output=True, text=True)
            self.assertNotEqual(result.returncode, 0)
            self.assertIn('constante JSON no válida', result.stderr)

    def test_missing_drafts_are_reported_without_output(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            result = subprocess.run([sys.executable, str(ROOT / 'herramientas/montar_pack.py'), '--directorio', str(root)], capture_output=True, text=True)
            self.assertNotEqual(result.returncode, 0)
            self.assertIn('gen-01.json', result.stderr)
            self.assertFalse((root / 'oposicion-fp2.json').exists())

    def test_build_full_synthetic_bank_and_validate(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            drafts = root / 'borradores'
            drafts.mkdir()
            for i in range(1, 41):
                d = 'GEN' if i <= 8 else 'ESP'
                tema = f'General {i}' if i <= 8 else f'Especifico {i - 8}'
                p = 'g' if i <= 8 else 'e'
                questions = [{'id': f'{p}{i:02}-q{j:02}', 'd': d, 't': tema, 'q': f'Pregunta {i}-{j}', 'o': ['Una', 'Dos', 'Tres', 'Cuatro'], 'a': [j % 4], 'e': 'Explicación propia.', 'src': 'Documento, apartado 1'} for j in range(20)]
                guide = [{'id': f'guia-{i}', 'title': tema, 'd': d, 't': tema, 'md': '\n'.join('Línea propia' for _ in range(8))}]
                cues = [{'d': d, 't': tema, 'cue': 'Pista', 'ans': 'Respuesta', 'trap': 'Trampa'} for _ in range(5)]
                draft = {'sources': {'Documento, apartado 1': {'name': 'Documento, apartado 1'}}, 'questions': questions, 'guide': guide, 'cues': cues}
                (drafts / nombre_borrador(i)).write_text(json.dumps(draft), encoding='utf-8')
            cmd = [sys.executable, str(ROOT / 'herramientas/montar_pack.py'), '--directorio', str(root)]
            result = subprocess.run(cmd, capture_output=True, text=True)
            self.assertEqual(result.returncode, 0, result.stderr)
            out = root / 'oposicion-fp2.json'
            original = out.read_bytes()
            pack = json.loads(original)
            self.assertEqual(len(pack['questions']), 800)
            self.assertEqual(len(pack['topics']), 40)
            self.assertEqual(pack['topics'][0], {'k': 'General 1', 'n': 'Constitución española', 'd': 'GEN', 'count': 20})
            self.assertEqual(pack['topics'][-1], {'k': 'Especifico 32', 'n': 'Informática aplicada al mantenimiento', 'd': 'ESP', 'count': 20})
            self.assertEqual({t['k'] for t in pack['topics']}, {q['t'] for q in pack['questions']})
            self.assertEqual(len(pack['sets']), 10)
            self.assertEqual(pack['exam']['reserve'], 5)
            plan = pack['plan']
            self.assertEqual(len(plan['weeks']), 20)
            tareas = [t for w in plan['weeks'] for t in w['tasks']]
            self.assertEqual(len(tareas), 85)  # 40 temas x 2 + 5 repasos
            self.assertEqual(len({t['id'] for t in tareas}), 85)
            self.assertTrue(all('start' not in w for w in plan['weeks']), 'el plan no debe inventar fechas')
            self.assertEqual(len(plan['checkpoints']), 5)
            self.assertEqual([c['set'] for c in plan['checkpoints']], [1, 2, 3, 4, 5])
            by_id = {q['id']: q for q in pack['questions']}
            for s in pack['sets']:
                self.assertEqual(len(set(s['questionIds'])), 75)
                self.assertEqual(sum(by_id[x]['d'] == 'GEN' for x in s['questionIds']), 19)
                self.assertEqual(sum(by_id[x]['d'] == 'GEN' for x in s['questionIds'][:70]), 18)
                self.assertEqual(sum(by_id[x]['d'] == 'GEN' for x in s['questionIds'][70:]), 1)
            self.assertEqual(subprocess.run(cmd, capture_output=True).returncode, 0)
            self.assertEqual(out.read_bytes(), original)
            result = subprocess.run([sys.executable, str(ROOT / 'herramientas/validar_pack.py'), str(out)], capture_output=True, text=True)
            self.assertEqual(result.returncode, 0, result.stderr)
            pack['questions'][0]['o'][1] = 'Una'
            out.write_text(json.dumps(pack), encoding='utf-8')
            result = subprocess.run([sys.executable, str(ROOT / 'herramientas/validar_pack.py'), str(out)], capture_output=True, text=True)
            self.assertNotEqual(result.returncode, 0)
            self.assertIn('opciones duplicadas', result.stderr)
            pack['questions'][0]['o'][1] = 'Dos'
            pack['sets'][0]['questionIds'][0] = 'no-existe'
            out.write_text(json.dumps(pack), encoding='utf-8')
            result = subprocess.run([sys.executable, str(ROOT / 'herramientas/validar_pack.py'), str(out)], capture_output=True, text=True)
            self.assertNotEqual(result.returncode, 0)
            self.assertIn('no-existe', result.stderr)

    def test_no_deja_par_mezclado_si_falla_el_indice(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            drafts = root / 'borradores'
            drafts.mkdir()
            for i in range(1, 41):
                d = 'GEN' if i <= 8 else 'ESP'
                tema = f'General {i}' if i <= 8 else f'Especifico {i - 8}'
                p = 'g' if i <= 8 else 'e'
                questions = [{'id': f'{p}{i:02}-q{j:02}', 'd': d, 't': tema, 'q': f'Pregunta {i}-{j}', 'o': ['Una', 'Dos', 'Tres', 'Cuatro'], 'a': [j % 4], 'e': 'Explicación propia.', 'src': 'Documento'} for j in range(20)]
                guide = [{'id': f'guia-{i}', 'title': tema, 'd': d, 't': tema, 'md': '\n'.join('Línea propia' for _ in range(8))}]
                cues = [{'d': d, 't': tema, 'cue': 'Pista', 'ans': 'Respuesta', 'trap': 'Trampa'} for _ in range(5)]
                (drafts / nombre_borrador(i)).write_text(json.dumps(
                    {'sources': {'Documento': {'name': 'Documento'}}, 'questions': questions, 'guide': guide, 'cues': cues}), encoding='utf-8')
            anterior = b'{"pack": "anterior"}\n'
            (root / 'oposicion-fp2.json').write_bytes(anterior)
            (root / 'index.json').mkdir()  # os.replace sobre un directorio falla
            result = subprocess.run([sys.executable, str(ROOT / 'herramientas/montar_pack.py'), '--directorio', str(root)],
                                    capture_output=True, text=True)
            self.assertNotEqual(result.returncode, 0)
            self.assertEqual((root / 'oposicion-fp2.json').read_bytes(), anterior)


class EquilibrioDeClaves(unittest.TestCase):
    """El script equilibrar_claves.py conserva la clave y es idempotente."""

    @staticmethod
    def copiar_borradores(tmp):
        destino = Path(tmp) / 'borradores'
        destino.mkdir()
        for ruta in (ROOT / 'app/packs/borradores').glob('*-[0-9][0-9].json'):
            shutil.copy2(ruta, destino / ruta.name)
        return destino

    @staticmethod
    def ejecutar(directorio, *extra):
        return subprocess.run([sys.executable, str(ROOT / 'herramientas/equilibrar_claves.py'),
                               '--directorio', str(directorio), *extra],
                              capture_output=True, text=True)

    @staticmethod
    def leer(directorio):
        return {ruta.name: json.loads(ruta.read_text(encoding='utf-8'))['questions']
                for ruta in sorted(Path(directorio).glob('*.json'))}

    def test_conserva_texto_de_la_clave_y_equilibra(self):
        with tempfile.TemporaryDirectory() as tmp:
            drafts = self.copiar_borradores(tmp)
            antes = self.leer(drafts)
            self.assertTrue(antes)
            resultado = self.ejecutar(drafts)
            self.assertEqual(resultado.returncode, 0, resultado.stderr)
            for nombre, viejas in antes.items():
                preguntas = self.leer(drafts)[nombre]
                self.assertEqual([q['id'] for q in preguntas], [q['id'] for q in viejas])
                for nueva, vieja in zip(preguntas, viejas):
                    with self.subTest(pregunta=nueva['id']):
                        self.assertEqual(len(nueva['a']), 1)
                        self.assertEqual(nueva['o'][nueva['a'][0]], vieja['o'][vieja['a'][0]],
                                         'la clave debe seguir apuntando al mismo texto')
                        self.assertEqual(sorted(nueva['o']), sorted(vieja['o']))
                        for campo in ('q', 'e', 'src', 'd', 't'):
                            self.assertEqual(nueva[campo], vieja[campo])
                        if len(vieja['a']) != 1:
                            self.assertEqual((nueva['o'], nueva['a']), (vieja['o'], vieja['a']))
                cuenta = equilibrar_claves.reparto(preguntas)
                self.assertLessEqual(max(cuenta.values()) / len(preguntas), 0.30,
                                     f'{nombre}: {dict(cuenta)}')
                self.assertLessEqual(max(cuenta.values()) / len(preguntas), 0.35)

    def test_es_idempotente(self):
        with tempfile.TemporaryDirectory() as tmp:
            drafts = self.copiar_borradores(tmp)
            self.assertEqual(self.ejecutar(drafts).returncode, 0)
            primera = {r.name: r.read_bytes() for r in drafts.glob('*.json')}
            segunda = self.ejecutar(drafts)
            self.assertEqual(segunda.returncode, 0, segunda.stderr)
            self.assertIn('Nada que hacer', segunda.stdout)
            self.assertEqual({r.name: r.read_bytes() for r in drafts.glob('*.json')}, primera)

    def test_dry_run_no_escribe(self):
        with tempfile.TemporaryDirectory() as tmp:
            drafts = Path(tmp) / 'borradores'
            drafts.mkdir()
            preguntas = [{'id': f'x-{i:02d}', 'd': 'GEN', 't': 'Tema', 'q': f'Pregunta {i}',
                          'o': ['Uno', 'Dos', 'Tres', 'Cuatro'], 'a': [0],
                          'e': 'Explicacion.', 'src': 'Fuente'} for i in range(20)]
            preguntas[0]['a'] = [0, 1]                       # respuesta multiple
            preguntas[1]['o'][1] = 'Todas las anteriores'    # remite a otras opciones
            preguntas[1]['a'] = [1]
            (drafts / 'gen-01.json').write_text(json.dumps(
                {'sources': {'Fuente': {'name': 'Fuente'}}, 'questions': preguntas},
                ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
            original = (drafts / 'gen-01.json').read_bytes()

            resultado = self.ejecutar(drafts, '--dry-run')
            self.assertEqual(resultado.returncode, 0, resultado.stderr)
            self.assertIn('no se ha escrito nada', resultado.stdout)
            self.assertEqual((drafts / 'gen-01.json').read_bytes(), original)

            self.assertEqual(self.ejecutar(drafts).returncode, 0)
            nuevas = json.loads((drafts / 'gen-01.json').read_text(encoding='utf-8'))['questions']
            self.assertEqual(nuevas[0]['a'], [0, 1], 'la respuesta multiple no se toca')
            self.assertEqual((nuevas[1]['o'], nuevas[1]['a']), (preguntas[1]['o'], [1]),
                             'la pregunta que remite a otras no se toca')
            for nueva, vieja in zip(nuevas, preguntas):
                self.assertEqual(nueva['o'][nueva['a'][0]], vieja['o'][vieja['a'][0]])
            cuenta = equilibrar_claves.reparto(nuevas)
            self.assertLessEqual(max(cuenta.values()) / len(nuevas), 0.30, dict(cuenta))

    def test_borradores_del_repositorio_ya_estan_equilibrados(self):
        rutas = equilibrar_claves.ficheros(ROOT / 'app/packs/borradores')
        self.assertGreaterEqual(len(rutas), 40)
        for ruta in rutas:
            preguntas = json.loads(ruta.read_text(encoding='utf-8'))['questions']
            cuenta = equilibrar_claves.reparto(preguntas)
            with self.subTest(fichero=ruta.name):
                self.assertLessEqual(max(cuenta.values()) / len(preguntas), 0.35, dict(cuenta))
                self.assertLessEqual(max(cuenta.values()) / len(preguntas), 0.30, dict(cuenta))


if __name__ == '__main__':
    unittest.main()
