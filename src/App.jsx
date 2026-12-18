import { useEffect, useState } from 'react'

const steps = ['Routing', 'Authentication', 'Authorization', 'Controller', 'EF Core', 'SQL Server']
const visitors = {
  Guest: { stop: 1, code: '401 Unauthorized', msg: 'No JWT token, so the request stops here.' },
  'Wrong role': { stop: 2, code: '403 Forbidden', msg: 'Signed in, but this role has no access.' },
  'Allowed role': { stop: 5, code: '200 OK', msg: 'Data returned. Welcome in.' },
}
const modules = {
  Appointments: 'Patients and receptionists book, reschedule and cancel. The service layer checks for appointment conflicts, and receptionists check patients in.',
  'Clinical records': 'Doctors record diagnoses and write prescriptions. Nurses record vital signs and examination results, and update medical records.',
  'Users and roles': 'Patient, Doctor, Nurse, Receptionist, Accountant, Manager, Admin and Cleaner, each limited to its own data and actions.',
  Finance: 'Accountants create financial operations, calculate monthly income and manage salaries.',
}
const design = [
  ['Layered architecture', 'Thin controllers, business rules in services, data access in repositories behind interfaces.'],
  ['Safe API contracts', 'Endpoints send and receive DTOs, never EF entities, mapped with AutoMapper.'],
  ['Authentication', 'ASP.NET Core Identity with JWT. Login is the only endpoint that needs no token.'],
  ['Domain model', 'Inheritance from ApplicationUser through Employee to medical and non-medical staff.'],
  ['Documentation', 'Swagger, plus use case, class, sequence diagrams and CRC cards.'],
]
const skills = ['C#', 'ASP.NET Core', 'Entity Framework Core', 'LINQ', 'SQL Server', 'JWT', 'Identity', 'Middleware', 'Dependency Injection', 'xUnit', 'Moq', 'Swagger', 'SOLID']

function Pipeline() {
  const [who, setWho] = useState('Allowed role')
  const [at, setAt] = useState(0)
  const [run, setRun] = useState(0)
  const { stop, code, msg } = visitors[who]
  const done = at >= stop

  useEffect(() => {
    setAt(0)
    const id = setInterval(() => setAt(n => Math.min(n + 1, stop)), 450)
    return () => clearInterval(id)
  }, [who, run, stop])

  return (
    <section className="pipe" aria-label="Request pipeline demo">
      <p>Demo: send a request as…</p>
      {Object.keys(visitors).map(v => (
        <button key={v} aria-pressed={v === who} onClick={() => { setWho(v); setAt(0); setRun(r => r + 1) }}>{v}</button>
      ))}
      <ol>
        {steps.map((s, i) => (
          <li key={s} className={i > at ? '' : done && i === stop && stop < 5 ? 'fail' : 'on'}>{s}</li>
        ))}
      </ol>
      <output className={done ? (stop < 5 ? 'fail' : 'ok') : ''}>
        {done ? <><b>{code}</b> {msg}</> : 'Processing…'}
      </output>
    </section>
  )
}

export default function App() {
  const [mod, setMod] = useState('Appointments')
  return (
    <>
      <nav><a href="#work">Project</a><a href="#skills">Skills</a><a href="#about">About</a><a href="#contact">Contact</a></nav>
      <header>
        <div>
          <h1>Yossef Ahmed</h1>
          <p>Junior .NET backend developer and Computer Science student at Alamein International University. Open to junior roles and internships.</p>
          <a className="btn" href="mailto:yossefahmed6332@gmail.com">Get in touch</a>
        </div>
        <Pipeline />
      </header>
      <main>
        <section id="work">
          <h2>Clinic APIs System</h2>
          <p>ASP.NET Core 9 REST API with 99 endpoints and 8 user roles, layered design, AutoMapper and DTOs, with 186 xUnit and Moq unit tests on the service layer.</p>
          <ul className="grid">{design.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ul>
          <h3>What each part does</h3>
          <div className="tabs">{Object.keys(modules).map(m => <button key={m} aria-pressed={m === mod} onClick={() => setMod(m)}>{m}</button>)}</div>
          <div className="card" key={mod}><h3>{mod}</h3><p>{modules[mod]}</p></div>
          <a href="https://github.com/yossefahmed6332/clinicAPIs-System">View the code on GitHub</a>
        </section>
        <section id="skills">
          <h2>My .NET toolbox</h2>
          <ul className="chips">{skills.map(s => <li key={s}>{s}</li>)}</ul>
        </section>
        <section id="about">
          <h2>About</h2>
          <p>B.Sc. in Computer Science, expected 2029, GPA 3.662 / 4.0.</p>
          <p>ICPC ECPC Qualifications 2026: 2nd place at the university, 142nd overall.</p>
        </section>
      </main>
      <footer id="contact">
        <h2>Let’s talk</h2>
        <a href="mailto:yossefahmed6332@gmail.com">yossefahmed6332@gmail.com</a>
        <a href="https://github.com/yossefahmed6332">GitHub</a>
      </footer>
    </>
  )
}
