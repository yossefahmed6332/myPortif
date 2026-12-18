export const project = {
  title: 'Clinic APIs System',
  summary:
    'ASP.NET Core 9 REST API with 99 endpoints and 8 user roles, layered design, AutoMapper and DTOs, with 186 xUnit and Moq unit tests on the service layer.',
  repoUrl: 'https://github.com/yossefahmed6332/clinicAPIs-System',
}

export const designPoints = [
  { title: 'Layered architecture', text: 'Thin controllers, business rules in services, data access in repositories behind interfaces.' },
  { title: 'Safe API contracts', text: 'Endpoints send and receive DTOs, never EF entities, mapped with AutoMapper.' },
  { title: 'Authentication', text: 'ASP.NET Core Identity with JWT. Login is the only endpoint that needs no token.' },
  { title: 'Domain model', text: 'Inheritance from ApplicationUser through Employee to medical and non-medical staff.' },
  { title: 'Documentation', text: 'Swagger, plus use case, class, sequence diagrams and CRC cards.' },
]

export const modules = [
  {
    title: 'Appointments',
    text: 'Patients and receptionists book, reschedule and cancel. The service layer checks for appointment conflicts, and receptionists check patients in.',
  },
  {
    title: 'Clinical records',
    text: 'Doctors record diagnoses and write prescriptions. Nurses record vital signs and examination results, and update medical records.',
  },
  {
    title: 'Users and roles',
    text: 'Patient, Doctor, Nurse, Receptionist, Accountant, Manager, Admin and Cleaner, each limited to its own data and actions.',
  },
  {
    title: 'Finance',
    text: 'Accountants create financial operations, calculate monthly income and manage salaries.',
  },
]
