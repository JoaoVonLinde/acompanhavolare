export const demoAccounts = {
  admin: {
    label: "Administrador",
    demoLabel: "Administrador",
    description: "Conheça a gestão de pacientes, profissionais e responsáveis.",
    email: "admin@volare.example",
    path: "/admin",
  },
  profissional: {
    label: "Fisioterapeuta",
    demoLabel: "Fisioterapeuta",
    description: "Conheça os registros de sessões e a evolução terapêutica.",
    email: "fisio@volare.example",
    path: "/profissional",
  },
  responsavel: {
    label: "Responsável",
    demoLabel: "Pais e responsáveis",
    description:
      "Conheça o acompanhamento das sessões e do desenvolvimento infantil.",
    email: "responsavel@volare.example",
    path: "/responsavel",
  },
} as const;

export const demoPassword = "Volare2026";

export const demoGuardianId = "juliana";

export const demoAdministrator = {
  name: "Ana Martins",
  firstName: "Ana",
  initials: "AM",
  role: "Administradora",
} as const;
