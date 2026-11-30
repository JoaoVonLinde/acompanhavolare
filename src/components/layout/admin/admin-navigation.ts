import {
  ClipboardList,
  ContactRound,
  Images,
  LayoutDashboard,
  Settings,
  ShieldCheck,
  Stethoscope,
  UserRound,
  UsersRound,
} from "lucide-react";

export const adminOverview = {
  path: "/admin",
  label: "Visão geral",
  Icon: LayoutDashboard,
} as const;

export const adminModules = {
  pacientes: {
    path: "/admin/pacientes",
    label: "Pacientes",
    Icon: UsersRound,
    description:
      "Consulte os cadastros e o histórico de acompanhamento dos pacientes da clínica.",
  },
  responsaveis: {
    path: "/admin/responsaveis",
    label: "Pais e responsáveis",
    Icon: ContactRound,
    description:
      "Organize os responsáveis e seus vínculos com os pacientes acompanhados pela clínica.",
  },
  fisioterapeutas: {
    path: "/admin/fisioterapeutas",
    label: "Fisioterapeutas",
    Icon: Stethoscope,
    description:
      "Consulte os profissionais e acompanhe a equipe de fisioterapia.",
  },
  sessoes: {
    path: "/admin/sessoes",
    label: "Sessões terapêuticas",
    Icon: ClipboardList,
    description:
      "Consulte os registros de atendimento e acompanhe a liberação de sessões aos responsáveis.",
  },
  galeria: {
    path: "/admin/galeria",
    label: "Galeria de mídias",
    Icon: Images,
    description:
      "Consulte os conteúdos vinculados aos atendimentos e acompanhe suas autorizações.",
  },
  acessos: {
    path: "/admin/acessos",
    label: "Gerenciamento de acessos",
    Icon: ShieldCheck,
    description:
      "Consulte os perfis de acesso utilizados nas rotinas administrativas da clínica.",
  },
  configuracoes: {
    path: "/admin/configuracoes",
    label: "Configurações",
    Icon: Settings,
    description:
      "Consulte as preferências do Diário Terapêutico Digital do Instituto Volare.",
  },
  perfil: {
    path: "/admin/perfil",
    label: "Meu perfil",
    Icon: UserRound,
    description:
      "Consulte as informações do perfil administrativo de demonstração.",
  },
} as const;

export const adminNavigation = [
  {
    label: "Gerenciamento",
    items: [
      adminOverview,
      adminModules.pacientes,
      adminModules.responsaveis,
      adminModules.fisioterapeutas,
      adminModules.sessoes,
      adminModules.galeria,
    ],
  },
  {
    label: "Administração",
    items: [adminModules.acessos, adminModules.configuracoes],
  },
];

export function getAdminModule(pathname: string) {
  return Object.values(adminModules).find(
    ({ path }) => pathname === path || pathname.startsWith(path + "/"),
  );
}
