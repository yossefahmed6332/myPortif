import { useEffect, useState } from 'react'
import { STEP_DELAY_MS } from '../data/pipeline.js'

/**
 * Advances one stage at a time until `stopAt`, then stops ticking.
 * Changing `stopAt` or `runId` restarts the animation from the first stage.
 */
export function usePipelineProgress(stopAt, runId) {
  const [reached, setReached] = useState(0)

  useEffect(() => {
    let current = 0
    setReached(0)
    const timer = setInterval(() => {
      current += 1
      setReached(current)
      if (current >= stopAt) clearInterval(timer)
    }, STEP_DELAY_MS)
    return () => clearInterval(timer)
  }, [stopAt, runId])

  return reached
}
