import { useState } from 'react'
import { pipelineSteps, scenarios } from '../data/pipeline.js'
import { usePipelineProgress } from '../hooks/usePipelineProgress.js'

const DEFAULT_SCENARIO = scenarios[scenarios.length - 1]

function stepState(index, reached, scenario) {
  if (index > reached) return 'idle'
  const finished = reached >= scenario.stopAt
  return finished && !scenario.ok && index === scenario.stopAt ? 'failed' : 'active'
}

export default function Pipeline() {
  const [scenario, setScenario] = useState(DEFAULT_SCENARIO)
  const [runId, setRunId] = useState(0) // bumps on every click so re-selecting replays
  const reached = usePipelineProgress(scenario.stopAt, runId)
  const finished = reached >= scenario.stopAt

  const select = (next) => {
    setScenario(next)
    setRunId((id) => id + 1)
  }

  const resultState = !finished ? '' : scenario.ok ? 'ok' : 'failed'

  return (
    <section className="pipeline surface" aria-label="Request pipeline demo">
      <p>Demo: send a request as…</p>
      {scenarios.map((s) => (
        <button key={s.id} type="button" aria-pressed={s.id === scenario.id} onClick={() => select(s)}>
          {s.id}
        </button>
      ))}
      <ol className="pipeline__steps">
        {pipelineSteps.map((name, i) => (
          <li key={name} className={`pipeline__step pipeline__step--${stepState(i, reached, scenario)}`}>
            {name}
          </li>
        ))}
      </ol>
      <output className={`pipeline__result ${resultState && `pipeline__result--${resultState}`}`}>
        {finished ? (
          <>
            <b>{scenario.code}</b> {scenario.message}
          </>
        ) : (
          'Processing…'
        )}
      </output>
    </section>
  )
}
