// Stages a request passes through, in order.
export const pipelineSteps = [
  'Routing',
  'Authentication',
  'Authorization',
  'Controller',
  'EF Core',
  'SQL Server',
]

// `stopAt` is the index of the last stage the request reaches.
// When `ok` is false, the stage at `stopAt` is where it fails.
export const scenarios = [
  { id: 'Guest', stopAt: 1, ok: false, code: '401 Unauthorized', message: 'No JWT token, so the request stops here.' },
  { id: 'Wrong role', stopAt: 2, ok: false, code: '403 Forbidden', message: 'Signed in, but this role has no access.' },
  { id: 'Allowed role', stopAt: pipelineSteps.length - 1, ok: true, code: '200 OK', message: 'Data returned. Welcome in.' },
]

export const STEP_DELAY_MS = 450
