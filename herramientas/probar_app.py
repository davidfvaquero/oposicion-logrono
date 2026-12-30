"""Prueba de navegador en una copia temporal, sin modificar app/packs/.
Ejecutar con Python que tenga Playwright y Chromium instalados.
Por defecto usa datos sintéticos; --real usa el pack ya montado.
"""

import argparse
import json
import re
from collections import Counter
from contextlib import suppress
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from shutil import copyfile
from tempfile import TemporaryDirectory
from threading import Thread
from urllib.parse import urlparse

from playwright.sync_api import Error, expect, sync_playwright  # pyright: ignore[reportMissingImports]

ROOT = Path(__file__).resolve().parents[1]
TITLE = 'Oposición Técnico Especialista FP II · Logroño'
PACK_FILE = 'oposicion-fp2.json'
PACK_FILES = ('index.json', PACK_FILE)


def fixture(site, template):
    site.mkdir(parents=True)
    for name in ('index.html', 'app.css', 'app.js'):
        copyfile(ROOT / template / name, site / name)
    packs = site / 'packs'
    packs.mkdir()
    pack_id = 'oposicion-fp2'
    (packs / 'index.json').write_text(json.dumps([
        {'id': pack_id, 'file': f'packs/{pack_id}.json'}
    ]))
    questions = [dict(id=f'q{i}', d='GEN' if i < 19 else 'ESP', s=2 if i < 3 else 0,
                      q=f'Enunciado de prueba {i}', o=['Correcta', 'Error 1', 'Error 2', 'Error 3'],
                      a=[0], e='Explicación de prueba.', t=('General 1' if i < 19 else 'Específico 2'), src='demo')
                 for i in range(75)]
    pack = dict(format='oposicion-pack/1', id=pack_id, name='Datos sintéticos', examDate='2033-01-02',
                exam={'questions': 75, 'minutes': 80, 'reserve': 5, 'pass': 50, 'target': 70},
                domains=[dict(k='GEN', n='Parte general', w=25), dict(k='ESP', n='Parte específica', w=75)],
                sets=[dict(n=1, label='Simulacro completo', questionIds=[q['id'] for q in reversed(questions)]),
                      dict(n=2, label='Simulacro de prueba')], questions=questions,
                guide=[dict(id='g', title='Apuntes de prueba', md='**Texto** de prueba', d='GEN')],
                cues=[dict(d='GEN', cue='Pista de prueba', ans='Respuesta de prueba', trap='Trampa')],
                plan=dict(weeks=[dict(title='Semana de prueba', tasks=[dict(id='t', text='Leer apuntes')])]),
                sources=dict(demo=dict(name='Fuente de prueba', url='https://example.invalid')))

    (packs / f'{pack_id}.json').write_text(json.dumps(pack))


class StaticHandler(SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        pass


def stage_real(site, source):
    packs = site / 'packs'
    packs.mkdir(parents=True)
    for name in ('index.html', 'app.css', 'app.js'):
        copyfile(ROOT / 'app' / name, site / name)
    for name in PACK_FILES:
        copyfile(source / name, packs / name)
    return json.loads((packs / PACK_FILE).read_text(encoding='utf-8'))


def exercise(browser, url, width, height, output, pack=None):
    page = browser.new_page(viewport={'width': width, 'height': height}, is_mobile=width == 390, has_touch=width == 390)
    try:
        exercise_page(page, url, width, height, output, pack)
    except Exception:
        if output:
            with suppress(Error):
                page.screenshot(path=output / f'fallo-{width}x{height}.png', timeout=2000)
        raise
    finally:
        page.close()


def question_button(page, n):
    return page.get_by_role('button', name=re.compile(f'^Pregunta {n}(,|$)'))


def exercise_page(page, url, width, height, output, pack):
    errors, requests, bad = [], [], []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.on('console', lambda msg: errors.append(msg.text) if msg.type == 'error' else None)
    page.on('request', lambda req: requests.append(req.url))
    page.on('requestfailed', lambda req: bad.append((req.url, req.failure)))
    page.on('response', lambda res: bad.append((res.url, res.status)) if res.status >= 400 else None)
    nav = lambda title: page.get_by_role('navigation', name='Secciones').get_by_role('link', name=title, exact=True).click()
    button = lambda name: page.get_by_role('button', name=name, exact=True)
    qbutton = lambda n: question_button(page, n)

    def layout(label):
        assert page.evaluate('document.documentElement.scrollWidth === innerWidth'), f'Desborde: {width} {label}'
        if output:
            page.screenshot(path=output / f'{label}-{width}x{height}.png')

    def indice_de_guias():
        """El índice de la guía no puede tapar el texto: en pantalla estrecha se
        oculta y su papel lo hace el desplegable .toc-select."""
        estrecho = width <= 820
        assert page.locator('.toc').is_visible() is not estrecho, \
            f'El índice de la guía debe ocultarse en pantalla estrecha ({width}px)'
        if estrecho:
            assert page.locator('.toc-select').is_visible(), 'Falta el desplegable de guías'

    page.goto(url)
    expect(page.get_by_role('heading', name=TITLE, exact=True)).to_be_visible(timeout=5000)
    expect(page.get_by_label('Fecha del examen', exact=True)).to_have_value('')
    layout('inicio')
    if pack is None:
        exercise_fixture(page, nav, button, layout, indice_de_guias)
    else:
        exercise_real(page, nav, button, layout, pack, indice_de_guias)
    assert not errors and not bad, (errors, bad)
    base = urlparse(url)
    assert all(urlparse(req)[:2] == base[:2] for req in requests), requests
    paths = {urlparse(req).path for req in requests}
    assert {base.path + 'packs/' + file for file in PACK_FILES} <= paths, requests
    print(f'{width}×{height}: navegación, progreso, simulacros y peticiones OK')


def exercise_fixture(page, nav, button, layout, indice_de_guias):
    page.get_by_label('Fecha del examen', exact=True).fill('2030-07-12')
    page.reload()
    expect(page.get_by_label('Fecha del examen', exact=True)).to_have_value('2030-07-12')
    nav('Guía')
    expect(page.get_by_role('heading', name='Apuntes de prueba')).to_be_visible()
    indice_de_guias()
    layout('guia')
    nav('Plan')
    page.get_by_text('Leer apuntes', exact=True).click()
    page.reload()
    expect(page.get_by_role('checkbox', name='Leer apuntes')).to_be_checked()
    nav('Banco')
    page.locator('summary').first.click()
    expect(page.locator('details[open]').get_by_text('Fuente: Fuente de prueba', exact=True)).to_be_visible()
    button('Marcar').click()
    expect(button('Quitar marca')).to_be_visible()
    page.get_by_label('Simulacro', exact=True).select_option('2')
    expect(page.get_by_text('3 preguntas', exact=True)).to_be_visible()
    layout('banco')
    nav('Tarjetas')
    page.locator('.flash').click()
    expect(page.get_by_text('→ Respuesta de prueba', exact=True)).to_be_visible()
    button('La sabía').click()
    expect(page.get_by_text('Nivel 1: 1', exact=True)).to_be_visible()
    nav('Practicar')
    page.get_by_label('Parte', exact=True).select_option('GEN')
    page.get_by_label('Tema', exact=True).select_option('General 1')
    page.get_by_label('Cantidad', exact=True).select_option('10')
    button('Empezar').click()
    session = page.evaluate("JSON.parse(localStorage.getItem('oposicion-fp2:sesion'))")
    assert len(session['qids']) == 10 and all(int(q[1:]) < 19 for q in session['qids'])
    assert 'General 1' in session['title']
    button('Terminar').click()
    button('Volver').click()
    expect(page.get_by_label('Tema', exact=True)).to_have_value('General 1')
    page.get_by_label('Parte', exact=True).select_option('ESP')
    page.get_by_label('Tema', exact=True).select_option('Específico 2')
    button('Empezar').click()
    session = page.evaluate("JSON.parse(localStorage.getItem('oposicion-fp2:sesion'))")
    assert len(session['qids']) == 10 and all(int(q[1:]) >= 19 for q in session['qids'])
    assert 'Específico 2' in session['title']
    layout('practica-tema')
    button('Terminar').click()
    button('Volver').click()
    page.evaluate("""() => {
      S.pack.topics = [
        {k:'g1', n:'General 1', d:'GEN', count:19},
        {k:'e2', n:'Específico 2', d:'ESP', count:56},
        ...Array.from({length:38}, (_, i) => ({k:'v'+i, n:'Vacío '+i, d:'ESP', count:0}))
      ];
    }""")
    nav('Inicio')
    nav('Practicar')
    expect(page.locator('.topic-row')).to_have_count(40)
    expect(page.get_by_role('button', name='Practicar tema g1 · General 1')).to_be_enabled()
    expect(page.get_by_role('button', name='Practicar tema v0 · Vacío 0')).to_be_disabled()
    assert page.get_by_label('Tema', exact=True).bounding_box()['height'] >= 44
    page.get_by_role('button', name='Practicar tema g1 · General 1').click()
    session = page.evaluate("JSON.parse(localStorage.getItem('oposicion-fp2:sesion'))")
    assert len(session['qids']) == 10 and all(int(q[1:]) < 19 for q in session['qids'])
    button('Terminar').click()
    button('Volver').click()
    page.get_by_label('Parte', exact=True).select_option('ALL')
    button('Empezar').click()
    page.get_by_role('button', name='Correcta', exact=False).click()
    button('Comprobar').click()
    expect(page.get_by_text('Correcto.', exact=True)).to_be_visible()
    button('Terminar').click()
    button('Volver').click()
    nav('Simulacros')
    page.get_by_role('heading', name='Simulacro de prueba').locator('xpath=../..').get_by_role('button', name='Empezar').click()
    expect(page.get_by_role('dialog')).to_contain_text('3 preguntas y 80 minutos')
    button('Cancelar').click()
    page.get_by_role('heading', name='Simulacro completo').locator('xpath=../..').get_by_role('button', name='Empezar').click()
    expect(page.get_by_role('dialog')).to_contain_text('75 preguntas y 80 minutos')
    button('Empezar ahora').click()
    expect(page.get_by_text('Pregunta 1 de 75 · 0 respondidas')).to_be_visible()
    assert page.locator('#timer').inner_text() in {'80:00', '79:59'}
    layout('simulacro')
    page.get_by_role('button', name='Correcta', exact=False).click()
    question_button(page, 2).click()
    page.get_by_role('button', name='Error 1', exact=False).click()
    page.reload()
    expect(page.get_by_text('Pregunta 2 de 75 · 2 respondidas')).to_be_visible()
    question_button(page, 75).click()
    expect(page.get_by_text('Pregunta de reserva', exact=True)).to_be_visible()
    expect(page.get_by_text('Enunciado de prueba 0', exact=True)).to_be_visible()
    page.get_by_role('button', name='Correcta', exact=False).click()
    button('Entregar').click()
    expect(page.get_by_role('dialog')).to_contain_text('no restan')
    page.get_by_role('dialog').get_by_role('button', name='Entregar').click()
    expect(page.get_by_text('1 de 70 correctas', exact=True)).to_be_visible()
    layout('resultado')
    nav('Ajustes')
    expect(page.get_by_label('Fecha del examen', exact=True)).to_have_value('2030-07-12')
    page.get_by_label('Fecha del examen', exact=True).fill('')
    page.reload()
    expect(page.get_by_label('Fecha del examen', exact=True)).to_have_value('')
    nav('Inicio')
    expect(page.get_by_text('1/70', exact=True)).to_be_visible()
    nav('Simulacros')
    page.clock.install()
    button('Repetir').click()
    button('Empezar ahora').click()
    page.clock.fast_forward(80 * 60 * 1000 + 1000)
    expect(page.get_by_text('0 de 70 correctas', exact=True)).to_be_visible()


def exercise_real(page, nav, button, layout, pack, indice_de_guias):
    first = pack['sets'][0]
    assert first['n'] == 1, first['n']
    questions = {q['id']: q for q in pack['questions']}
    ids = first['questionIds']
    selected = set(ids)
    assert len(selected) == len(ids) == 75, 'El simulacro 1 debe tener 75 IDs distintos'
    mix = Counter(questions[qid]['d'] for qid in ids)
    assert mix == {'GEN': 19, 'ESP': 56}, mix
    assert pack['exam']['minutes'] == 80, pack['exam']

    nav('Practicar')
    if pack.get('topics'):
        expect(page.locator('.topic-row')).to_have_count(40)
        for domain, topic in [('GEN', 'General 1'), ('ESP', 'Especifico 2')]:
            page.get_by_label('Parte', exact=True).select_option(domain)
            page.get_by_label('Tema', exact=True).select_option(topic)
            page.get_by_label('Cantidad', exact=True).select_option('10')
            button('Empezar').click()
            session = page.evaluate("JSON.parse(localStorage.getItem('oposicion-fp2:sesion'))")
            assert len(session['qids']) == 10
            assert all(questions[qid]['d'] == domain and questions[qid]['t'] == topic for qid in session['qids'])
            assert topic in session['title']
            layout('tema-' + domain)
            button('Terminar').click()
            button('Volver').click()
    nav('Guía')
    expect(page.get_by_role('article').get_by_role('heading', name=pack['guide'][0]['title'], exact=True)).to_be_visible()
    assert page.get_by_role('article').locator('.md').inner_text().strip(), 'Guía sin contenido'
    indice_de_guias()
    layout('guia')

    nav('Plan')
    expect(page.get_by_role('heading', name=re.compile('^Semana 20'))).to_be_visible()
    expect(page.get_by_text('0 de 85 tareas hechas', exact=True)).to_be_visible()
    expect(page.get_by_text(re.compile('Fija la fecha del examen'))).to_be_visible()
    nav('Inicio')
    page.get_by_label('Fecha del examen', exact=True).fill('2030-07-12')
    nav('Plan')
    expect(page.get_by_text(re.compile('Fija la fecha del examen'))).to_have_count(0)
    assert page.locator('table.ledger tbody tr').first.locator('td').first.inner_text() != '—', 'El plan no reparte fechas'
    layout('plan')
    nav('Inicio')
    page.get_by_label('Fecha del examen', exact=True).fill('')

    nav('Tarjetas')
    expect(page.get_by_text(f'Tarjeta 1 de {len(pack["cues"])}', exact=True)).to_be_visible()
    card = page.locator('.flash')
    cue = card.locator('.front').inner_text()
    card.click()
    answer = card.locator('.back .answer').first.inner_text()
    assert any(c['cue'] == cue and f'→ {c["ans"]}' == answer for c in pack['cues']), (cue, answer)
    layout('tarjetas')
    button('La sabía').click()
    page.reload()
    expect(page.get_by_text('Nivel 1: 1', exact=True)).to_be_visible()

    # Actualización desde la clave antigua «bloque|pista»: una pista única
    # conserva su nivel y una pista repetida no copia el acierto a dos tarjetas.
    viejas = Counter(f"{c.get('d', '')}|{c['cue']}" for c in pack['cues'])
    unica = next(k for k, n in viejas.items() if n == 1)
    repetida = next(k for k, n in viejas.items() if n > 1)
    page.evaluate(
        """([clave, tarjetas]) => {
            const p = JSON.parse(localStorage.getItem(clave) || '{}');
            p.cards = tarjetas;
            localStorage.setItem(clave, JSON.stringify(p));
        }""",
        ['oposicion-fp2:progreso', {unica: 2, repetida: 3}],
    )
    page.reload()
    expect(page.get_by_text('Nivel 2: 1', exact=True)).to_be_visible()
    expect(page.get_by_text('Nivel 3: 0', exact=True)).to_be_visible()

    nav('Simulacros')
    mock = page.locator('.card').filter(has=page.get_by_role('heading', name=first['label'], exact=True))
    mock.get_by_role('button', name='Empezar', exact=True).click()
    dialog = page.get_by_role('dialog')
    expect(dialog).to_contain_text('75 preguntas y 80 minutos')
    expect(dialog).to_contain_text('Las últimas 5 preguntas son de reserva.')
    expect(dialog).to_contain_text('Los errores y las respuestas en blanco no restan.')
    button('Empezar ahora').click()
    expect(page.get_by_text('Pregunta 1 de 75 · 0 respondidas', exact=True)).to_be_visible()
    expect(page.locator('.qgrid button')).to_have_count(75)
    assert page.locator('#timer').inner_text() in {'80:00', '79:59'}
    layout('simulacro')

    def normalized(text):
        return ' '.join(text.split())

    scored_stems = Counter(normalized(questions[qid]['q']) for qid in ids[:70])

    def show_question(position):
        question_button(page, position).click()
        stem = page.locator('.qcard .qtext')
        expect(page.get_by_text('Pregunta de reserva', exact=True)).to_have_count(int(position > 70))
        if position > 70:
            question = questions[ids[position - 1]]
            expect(stem).to_have_text(question['q'])
            return question
        # La app baraja las evaluables, pero mantiene las cinco reservas al final.
        text = normalized(stem.inner_text())
        assert text in scored_stems, text
        opts = Counter(normalized(t) for t in page.locator('.qcard button.opt span:last-child').all_text_contents())
        matches = [questions[qid] for qid in ids[:70] if normalized(questions[qid]['q']) == text
                   and Counter(map(normalized, questions[qid]['o'])) == opts]
        assert matches and all(q['a'] == matches[0]['a'] and q['o'] == matches[0]['o'] for q in matches), text
        return matches[0]

    def answer_question(position, correct):
        question = show_question(position)
        choices = question['a'] if correct else [next(i for i in range(len(question['o'])) if i not in question['a'])]
        for i in choices:
            page.locator('.qcard button.opt').filter(
                has=page.get_by_text(question['o'][i], exact=True)
            ).click()

    answer_question(1, correct=True)
    answer_question(2, correct=False)
    page.reload()
    expect(page.get_by_text('Pregunta 2 de 75 · 2 respondidas', exact=True)).to_be_visible()
    show_question(70)
    for position in range(71, 75):
        show_question(position)
    answer_question(75, correct=True)
    button('Entregar').click()
    expect(dialog).to_contain_text('72 sin responder (no restan).')
    dialog.get_by_role('button', name='Entregar', exact=True).click()
    expect(page.get_by_text('1 de 70 correctas', exact=True)).to_be_visible()
    expect(page.get_by_text('Las 5 de reserva no puntúan.', exact=True)).to_be_visible()
    layout('resultado')
    page.get_by_label('Filtro', exact=True).select_option('all')
    stems = list(map(normalized, page.locator('#view .item .qtext').all_text_contents()))
    assert len(stems) == 75
    assert Counter(stems[:70]) == scored_stems, 'Las evaluables no coinciden con el simulacro 1'
    nav('Inicio')
    expect(page.get_by_text('1/70', exact=True)).to_be_visible()

    nav('Banco')
    page.get_by_label('Simulacro', exact=True).select_option(str(first['n']))
    expect(page.get_by_text('75 preguntas', exact=True)).to_be_visible()
    for domain, count in mix.items():
        page.get_by_label('Parte', exact=True).select_option(domain)
        expect(page.get_by_text(f'{count} preguntas', exact=True)).to_be_visible()
        if count > 30:
            button(f'Mostrar más ({count - 30} restantes)').click()
        expected = [q['id'] for q in pack['questions'] if q['d'] == domain and q['id'] in selected]
        expect(page.locator('summary .mono')).to_have_text(expected)
    layout('banco')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--capturas', type=Path)
    parser.add_argument('--plantilla', default='app', choices=['app', 'ejemplo'])
    parser.add_argument('--real', action='store_true', help='Usar el pack real ya montado')
    parser.add_argument('--packs', type=Path, help='Directorio del pack montado (por defecto app/packs; solo con --real)')
    args = parser.parse_args()
    if args.real and args.plantilla != 'app':
        parser.error('--real solo sirve con --plantilla app')
    if args.packs and not args.real:
        parser.error('--packs requiere --real')
    if args.capturas:
        args.capturas.mkdir(parents=True, exist_ok=True)
    with TemporaryDirectory() as tmp:
        site = Path(tmp) / 'proyecto' / 'app'
        pack = None
        if args.real:
            try:
                pack = stage_real(site, args.packs or ROOT / 'app/packs')
            except (OSError, ValueError) as exc:
                parser.error(f'No se pudo preparar el pack real; ejecuta herramientas/montar_pack.py primero: {exc}')
        else:
            fixture(site, args.plantilla)
        with ThreadingHTTPServer(('127.0.0.1', 0), partial(StaticHandler, directory=tmp)) as server:
            worker = Thread(target=server.serve_forever, daemon=True)
            worker.start()
            try:
                url = f'http://127.0.0.1:{server.server_port}/proyecto/app/'
                with sync_playwright() as pw:
                    browser = pw.chromium.launch()
                    failures = []
                    for width, height in [(390, 844), (1280, 800)]:
                        try:
                            exercise(browser, url, width, height, args.capturas, pack)
                        except (AssertionError, Error) as exc:
                            exc.add_note(f'Viewport: {width}×{height}')
                            failures.append(exc)
                    browser.close()
                    if failures:
                        raise ExceptionGroup('Fallos de navegador', failures)
            finally:
                server.shutdown()
                worker.join()


if __name__ == '__main__':
    main()
