import React, { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { animateUI } from './motion.js';

const blocks = {
  forward: ['↟', 'Avanzar una casilla'],
  left: ['↶', 'Girar a la izquierda'],
  right: ['↷', 'Girar a la derecha'],
  sensor: ['◉', 'Si hay obstáculo, parar'],
};
const actions = [['↑', 'Subir bloque'], ['↓', 'Bajar bloque'], ['×', 'Quitar bloque']];
const start = { x: 0, y: 2, direction: 0 };
const offsets = [[-65, -60], [-42, -85], [-18, -55], [12, -90], [38, -58], [55, -27], [-75, -15], [-48, 8], [-20, 25], [8, 15], [35, 33], [65, 8]];
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

function hasObstacle({ x, y }) {
  return x === 3 && y === 2;
}

export function RobotWorkbench() {
  const [program, setProgram] = useState([]);
  const [robot, setRobot] = useState(start);
  const [result, setResult] = useState('El robot espera tus instrucciones.');
  const [step, setStep] = useState(null);
  const [running, setRunning] = useState(false);
  const [complete, setComplete] = useState(false);
  const [confetti, setConfetti] = useState(false);
  const board = useRef(null);
  const list = useRef(null);
  const palette = useRef(null);
  const confettiTimer = useRef(null);
  const nextId = useRef(0);
  const run = useRef(null);

  useEffect(() => () => {
    run.current?.abort();
    clearTimeout(confettiTimer.current);
  }, []);

  function headerBottom() {
    return document.querySelector('.header').getBoundingClientRect().bottom;
  }

  function animateStep(index, frames, duration) {
    const row = list.current.children[index];
    const bounds = row?.getBoundingClientRect();
    const listBounds = list.current.getBoundingClientRect();
    if (!bounds || document.hidden || bounds.bottom < Math.max(headerBottom(), listBounds.top) ||
        bounds.top > Math.min(innerHeight, listBounds.bottom)) return;
    animateUI(row, frames, duration);
  }

  function addBlock(type) {
    const block = { id: nextId.current++, type };
    flushSync(() => setProgram([...program, block]));
    animateStep(program.length, [
      { opacity: 0, transform: 'translateY(-10px) scale(.96)' },
      { opacity: 1, transform: 'none' },
    ], 300);
    setResult(`${blocks[type][1]} añadido al programa.`);
  }

  function editBlock(index, action) {
    const updated = [...program];
    const [block] = updated.splice(index, 1);
    const next = action === 2 ? Math.min(index, updated.length - 1) : index + (action === 0 ? -1 : 1);
    if (action !== 2) updated.splice(next, 0, block);
    flushSync(() => setProgram(updated));
    if (updated.length) {
      animateStep(next, [
        { opacity: .55, transform: `translateY(${action === 0 ? 8 : -8}px)` },
        { opacity: 1, transform: 'none' },
      ], 260);
    }
    (list.current.children[next]?.querySelector('.program-control:not(:disabled)') ||
      palette.current.querySelector('.add-block')).focus();
  }

  function visibleFraction() {
    const bounds = board.current.getBoundingClientRect();
    const visible = Math.max(0, Math.min(bounds.bottom, innerHeight) - Math.max(bounds.top, headerBottom()));
    return visible / bounds.height;
  }

  async function runProgram() {
    if (run.current || !program.length) return;
    const controller = new AbortController();
    run.current = controller;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    setRunning(true);
    setComplete(false);
    setConfetti(false);
    if (visibleFraction() < .7) {
      board.current.scrollIntoView({ behavior: reduced.matches ? 'auto' : 'smooth', block: 'center' });
      await wait(reduced.matches ? 0 : 360);
    }
    if (controller.signal.aborted) return;

    setResult('El robot está ejecutando el programa.');
    let position = robot;
    let sensorEnabled = false;
    let stopped = false;
    let reachedGoal = false;

    for (const [index, { type }] of program.entries()) {
      setStep(index);
      animateStep(index, [
        { filter: 'brightness(1)', transform: 'scale(1)' },
        { filter: 'brightness(1.25)', transform: 'scale(1.025)' },
        { filter: 'brightness(1)', transform: 'scale(1)' },
      ], 360);

      const { x, y, direction } = position;
      const [dx, dy] = [[1, 0], [0, 1], [-1, 0], [0, -1]][direction];
      const next = { x: x + dx, y: y + dy };
      const sensorStop = 'Sensor activado: hay un obstáculo. El robot se detiene.';
      if (type === 'sensor') {
        sensorEnabled = true;
        stopped = hasObstacle(next);
        setResult(stopped ? sensorStop : 'Sensor activado: el camino está libre.');
      } else if (type === 'left' || type === 'right') {
        position = { ...position, direction: (direction + (type === 'left' ? 3 : 1)) % 4 };
        setRobot(position);
      } else if (next.x < 0 || next.x >= 6 || next.y < 0 || next.y >= 5) {
        setResult('El borde del tablero detuvo el robot. Prueba otra secuencia.');
        stopped = true;
      } else if (hasObstacle(next)) {
        setResult(sensorEnabled ? sensorStop : 'El robot encontró un obstáculo y se detuvo.');
        stopped = true;
      } else {
        position = { ...position, ...next };
        setRobot(position);
        reachedGoal = next.x === 5 && next.y === 2;
        if (reachedGoal) {
          setComplete(true);
          setResult('¡Llegaste a la meta! El robot completó el recorrido.');
          stopped = true;
        }
      }

      await wait(reduced.matches ? 0 : 430);
      if (controller.signal.aborted) return;
      if (stopped) break;
    }
    if (reachedGoal && !reduced.matches && !document.hidden && visibleFraction() >= .5) {
      clearTimeout(confettiTimer.current);
      setConfetti(true);
      confettiTimer.current = setTimeout(() => setConfetti(false), 1000);
    }
    if (!stopped) setResult('Programa terminado. Puedes cambiar los bloques y volver a probar.');
    setStep(null);
    setRunning(false);
    run.current = null;
  }

  function reset() {
    clearTimeout(confettiTimer.current);
    setProgram([]);
    setRobot(start);
    setComplete(false);
    setConfetti(false);
    setResult('Tablero y programa reiniciados.');
  }

  return (
    <div className="robot-logic">
      <div className="robot-workbench">
        <div className="workbench-heading">
          <div>
            <h3>Del sensor al movimiento.</h3>
            <p>Lleve el robot a la bandera sin chocar con el obstáculo. Añada bloques, ordénelos y ejecútelos.</p>
          </div>
          <span className="workbench-mark">01—04</span>
        </div>
        <div className="robot-simulation">
          <div
            ref={board}
            className={complete ? 'robot-board is-complete' : 'robot-board'}
            id="robot-board"
            role="img"
            aria-label="Tablero de seis columnas y cinco filas. El robot empieza en la primera columna de la tercera fila, mirando a la derecha. Hay un obstáculo en la cuarta columna y una bandera de meta en la sexta columna de esa fila."
          >
            <span className="board-obstacle" aria-hidden="true" />
            <span className="board-goal" aria-hidden="true" />
            <span
              className="robot-sprite"
              id="robot-sprite"
              aria-hidden="true"
              style={robot === start ? undefined : {
                '--robot-col': robot.x,
                '--robot-row': robot.y,
                '--robot-angle': `${90 + robot.direction * 90}deg`,
              }}
            >
              <svg viewBox="0 0 64 64">
                <path d="M32 5 53 45H11L32 5Z" fill="currentColor" />
                <circle cx="32" cy="37" r="5" fill="#fff" />
                <path d="M18 48h28l5 8H13l5-8Z" fill="#d3d9cf" />
                <circle cx="20" cy="55" r="4" fill="#20211f" />
                <circle cx="44" cy="55" r="4" fill="#20211f" />
              </svg>
            </span>
            <span className="goal-confetti" id="goal-confetti" aria-hidden="true">
              {confetti && offsets.map(([x, y], index) => (
                <span key={x} style={{ '--dx': `${x}px`, '--dy': `${y}px`, '--spin': `${index % 2 ? -260 : 260}deg` }} />
              ))}
            </span>
          </div>
          <div className="board-labels"><span>Inicio</span><span>Obstáculo</span><span>Meta</span></div>
        </div>
      </div>
      <div className="block-programmer">
        <div ref={palette} className="block-palette" aria-label="Bloques disponibles">
          <p className="block-label">ELIGE UN BLOQUE</p>
          {Object.entries(blocks).map(([type, [symbol, label]]) => (
            <button key={type} type="button" className={`add-block block-${type}`} data-block={type} disabled={running} onClick={() => addBlock(type)}>
              <span aria-hidden="true">{symbol}</span>{label}
            </button>
          ))}
        </div>
        <div className="program-area">
          <p className="block-label">MI PROGRAMA</p>
          <ol ref={list} id="robot-program" className="robot-program" aria-label="Bloques del programa">
            {program.length === 0 && <li className="program-empty">Añade un bloque para empezar.</li>}
            {program.map(({ id, type }, index) => (
              <li key={id} data-block={type} aria-current={step === index ? 'step' : undefined}>
                <span className="program-step">{blocks[type][1]}</span>
                {actions.map(([symbol, label], action) => (
                  <button
                    key={symbol}
                    type="button"
                    className="program-control"
                    aria-label={`${label}: ${blocks[type][1]}`}
                    disabled={running || (action === 0 && index === 0) || (action === 1 && index === program.length - 1)}
                    onClick={() => editBlock(index, action)}
                  >
                    {symbol}
                  </button>
                ))}
              </li>
            ))}
          </ol>
          <div className="program-actions">
            <button type="button" id="run-program" className="button button-lime" disabled={running || !program.length} onClick={runProgram}>Ejecutar <span aria-hidden="true">▶</span></button>
            <button type="button" id="reset-program" className="reset-program" disabled={running} onClick={reset}>Reiniciar</button>
          </div>
          <output id="sensor-result" aria-live="polite">{result}</output>
        </div>
      </div>
    </div>
  );
}
