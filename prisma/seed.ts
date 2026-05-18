import { PrismaClient } from "@prisma/client";
import { createClient } from "@supabase/supabase-js";

const prisma = new PrismaClient();

const TEST_USER_EMAIL = "test@launchpad.dev";
const TEST_USER_PASSWORD = "launchpad-test-2024";

const STARTUPS: Array<{
  name: string;
  description: string;
  stage: string;
  positions: Array<{ title: string; description: string }>;
}> = [
  {
    name: "Agropay",
    description:
      "Plataforma de pagos digitales para agricultores en zonas rurales de LATAM. Permite recibir pagos de cooperativas, acceder a crédito y gestionar ingresos desde un celular básico.",
    stage: "MVP lanzado",
    positions: [
      {
        title: "Product Designer",
        description:
          "Diseña flujos de onboarding y transacciones para usuarios con baja alfabetización digital. Experiencia en diseño inclusivo requerida.",
      },
      {
        title: "Backend Engineer",
        description:
          "Construye la capa de integración con operadores de telecomunicaciones y APIs de bancos rurales. Node.js o Go.",
      },
      {
        title: "Growth Lead",
        description:
          "Diseña la estrategia de adquisición en campo: alianzas con cooperativas, ferias agrícolas y programas gubernamentales.",
      },
    ],
  },
  {
    name: "LexIA",
    description:
      "IA legal para pequeñas empresas en México. Genera contratos, responde consultas laborales y alerta sobre riesgos regulatorios en tiempo real.",
    stage: "Primeros usuarios",
    positions: [
      {
        title: "ML Engineer",
        description:
          "Fine-tuning de LLMs sobre corpus legal mexicano. Experiencia con RAG y evaluación de calidad jurídica de outputs.",
      },
      {
        title: "Fullstack Engineer",
        description:
          "Desarrolla el editor de contratos y el panel de alertas regulatorias. React + Next.js + Python backend.",
      },
    ],
  },
  {
    name: "Fresco",
    description:
      "Marketplace B2B que conecta productores locales de alimentos con restaurantes y hoteles en Colombia. Elimina intermediarios y garantiza frescura mediante logística de última milla propia.",
    stage: "Primeros ingresos",
    positions: [
      {
        title: "Operations Lead",
        description:
          "Gestiona la red de productores y la operación logística. Experiencia en supply chain y operaciones de campo en Colombia.",
      },
      {
        title: "Android Developer",
        description:
          "Desarrolla la app de entrega para conductores. Kotlin, optimización de batería y modo offline.",
      },
      {
        title: "Data Analyst",
        description:
          "Modela la demanda por restaurante y temporada para reducir desperdicio. Python + SQL + Metabase.",
      },
    ],
  },
  {
    name: "Edukana",
    description:
      "Plataforma de microlearning B2B para empresas que necesitan capacitar empleados en habilidades técnicas. Cursos de 5 minutos, gamificados, en español.",
    stage: "MVP en construcción",
    positions: [
      {
        title: "Content Lead",
        description:
          "Dirige la producción de cursos técnicos: currículum, guiones y QA pedagógico. Background en instructional design.",
      },
      {
        title: "Fullstack Engineer",
        description:
          "Construye la plataforma LMS: player de video, sistema de badges, y analytics de completación. Next.js + Supabase.",
      },
    ],
  },
  {
    name: "Cobro Fácil",
    description:
      "Herramienta de cobranza inteligente para pymes en Argentina. Automatiza recordatorios, gestiona planes de pago y predice riesgo de mora usando historial de pagos.",
    stage: "Solo idea",
    positions: [
      {
        title: "Cofounder Técnico",
        description:
          "Lidera la arquitectura y el desarrollo del producto. Equity. Buscamos alguien que haya construido productos SaaS antes.",
      },
      {
        title: "Sales Engineer",
        description:
          "Cierra los primeros 50 clientes pyme y construye el playbook de ventas. Experiencia en ventas B2B en Argentina.",
      },
    ],
  },
  {
    name: "Salud360",
    description:
      "Red de telemedicina especializada en salud mental para empresas en Chile. Conecta empleados con psicólogos en menos de 24 horas.",
    stage: "Primeros usuarios",
    positions: [
      {
        title: "Clinical Operations Manager",
        description:
          "Gestiona la red de psicólogos: onboarding, calidad clínica y cumplimiento regulatorio. Formación en psicología o medicina.",
      },
      {
        title: "iOS Developer",
        description:
          "Desarrolla la app de videoconsultas con cifrado end-to-end y soporte de baja conectividad. Swift + WebRTC.",
      },
      {
        title: "B2B Sales Lead",
        description:
          "Vende el beneficio corporativo a empresas de 200+ empleados. Conocimiento del mercado de RRHH en Chile.",
      },
    ],
  },
  {
    name: "Tranzit",
    description:
      "Plataforma de movilidad para empresas: gestión de flotas, rutas optimizadas y reporte de huella de carbono. Enfocada en empresas con 50-500 empleados en LATAM.",
    stage: "MVP lanzado",
    positions: [
      {
        title: "Backend Engineer",
        description:
          "Diseña el motor de optimización de rutas y el sistema de tracking en tiempo real. Go o Rust preferido.",
      },
      {
        title: "UX Researcher",
        description:
          "Investiga los flujos de gestión de flotas con coordinadores de transporte. Entrega prototipos testeados.",
      },
    ],
  },
  {
    name: "PropTech Andino",
    description:
      "Plataforma de inversión fraccionada en bienes raíces comerciales en Perú y Colombia. Permite invertir desde USD 500 en propiedades prime.",
    stage: "Idea validada",
    positions: [
      {
        title: "Legal & Compliance Lead",
        description:
          "Estructura los vehículos de inversión, gestiona el cumplimiento regulatorio con SMV/SFC y redacta prospectos.",
      },
      {
        title: "Frontend Engineer",
        description:
          "Construye el dashboard de portafolio y el flujo de inversión. React + TypeScript, experiencia en fintech.",
      },
      {
        title: "Real Estate Analyst",
        description:
          "Evalúa propiedades, modela retornos y elabora los reportes para inversores. Experiencia en valoración inmobiliaria.",
      },
    ],
  },
  {
    name: "Huella Cero",
    description:
      "Software de gestión de huella de carbono y reporte ESG para empresas medianas en LATAM. Automatiza la captura de datos y genera reportes para marcos internacionales (GRI, TCFD).",
    stage: "MVP en construcción",
    positions: [
      {
        title: "Sustainability Consultant",
        description:
          "Diseña la metodología de cálculo de emisiones y valida los reportes contra estándares GRI y TCFD.",
      },
      {
        title: "Data Engineer",
        description:
          "Construye los conectores con ERPs (SAP, Oracle) y las pipelines de ingesta de datos de consumo. Python + dbt.",
      },
    ],
  },
  {
    name: "Turista Local",
    description:
      "App de experiencias auténticas para turismo interno en LATAM. Conecta viajeros locales con guías comunitarios en destinos fuera del radar.",
    stage: "Primeros usuarios",
    positions: [
      {
        title: "Community Manager",
        description:
          "Recluta y onboardea guías comunitarios en Colombia, Perú y México. Gestiona la calidad de las experiencias.",
      },
      {
        title: "React Native Developer",
        description:
          "Desarrolla la app móvil: búsqueda de experiencias, reservas y pagos. React Native + Expo.",
      },
      {
        title: "Marketing Lead",
        description:
          "Diseña y ejecuta campañas de adquisición de viajeros. SEO, contenido y performance en redes sociales.",
      },
    ],
  },
  {
    name: "FinEduca",
    description:
      "App de educación financiera con simuladores de inversión y ahorro para jóvenes de 18-30 años en LATAM. Gamificada, con retos semanales y comparación entre amigos.",
    stage: "MVP lanzado",
    positions: [
      {
        title: "Product Manager",
        description:
          "Define el roadmap, gestiona el backlog y coordina lanzamientos. Experiencia en productos consumer con métricas de retención.",
      },
      {
        title: "Backend Engineer",
        description:
          "Construye los simuladores financieros y el sistema de retos. Node.js + PostgreSQL.",
      },
    ],
  },
  {
    name: "Konstrukt",
    description:
      "ERP simplificado para constructoras medianas en México. Gestión de proyectos, presupuestos, subcontratistas y avance de obra desde un tablet.",
    stage: "Primeros ingresos",
    positions: [
      {
        title: "Senior Fullstack Engineer",
        description:
          "Lidera el desarrollo de los módulos de presupuesto y avance de obra. React + Django + PostgreSQL.",
      },
      {
        title: "Customer Success Lead",
        description:
          "Onboardea nuevas constructoras y reduce churn en los primeros 90 días. Experiencia en SaaS B2B.",
      },
      {
        title: "Sales Representative",
        description:
          "Prospecta y cierra constructoras medianas (50-500 empleados) en CDMX y Monterrey.",
      },
    ],
  },
  {
    name: "Vetly",
    description:
      "Plataforma de gestión para clínicas veterinarias en Brasil. Historias clínicas digitales, agenda automatizada, recordatorios de vacunas y facturación integrada.",
    stage: "Empresa funcionando",
    positions: [
      {
        title: "Android Developer",
        description:
          "Desarrolla la app para veterinarios: historia clínica offline-first y sincronización. Kotlin + Room.",
      },
      {
        title: "Data Analyst",
        description:
          "Construye el dashboard de métricas de clínica (NPS, retención de pacientes, ingresos). SQL + Looker.",
      },
    ],
  },
  {
    name: "Rekrut",
    description:
      "ATS con IA para startups y pymes en LATAM. Parseo de CVs, scoring automático de candidatos y workflow de entrevistas colaborativo.",
    stage: "Idea validada",
    positions: [
      {
        title: "NLP Engineer",
        description:
          "Construye el parser de CVs y el modelo de scoring de candidatos. Python + spaCy + transformers.",
      },
      {
        title: "Product Designer",
        description:
          "Diseña el flujo de revisión de candidatos y la experiencia de entrevistadores. Figma + investigación con reclutadores.",
      },
      {
        title: "Fullstack Engineer",
        description:
          "Desarrolla el pipeline de entrevistas y las integraciones con Google Calendar y Zoom. Next.js + FastAPI.",
      },
    ],
  },
  {
    name: "Bodega Digital",
    description:
      "Digitalización de tiendas de barrio en LATAM: punto de venta en tablet, inventario inteligente y acceso a crédito basado en ventas reales.",
    stage: "Primeros usuarios",
    positions: [
      {
        title: "Field Sales Representative",
        description:
          "Adquiere bodegas/tiendas en Lima y Bogotá. Visitas en campo, demos y onboarding presencial.",
      },
      {
        title: "React Native Developer",
        description:
          "Desarrolla el POS para tablet Android con soporte offline. React Native + SQLite.",
      },
      {
        title: "Credit Risk Analyst",
        description:
          "Construye el modelo de scoring crediticio basado en historial de ventas. Python + scikit-learn.",
      },
    ],
  },
];

async function main() {
  console.log("Seeding database...");

  // Upsert all startups and positions
  for (const startuData of STARTUPS) {
    const startup = await prisma.startup.upsert({
      where: { id: await getOrCreateStartupId(startuData.name) },
      create: {
        name: startuData.name,
        description: startuData.description,
        stage: startuData.stage,
        ownerId: null,
      },
      update: {
        description: startuData.description,
        stage: startuData.stage,
      },
    });

    for (const pos of startuData.positions) {
      const existing = await prisma.position.findFirst({
        where: { startupId: startup.id, title: pos.title },
      });
      if (!existing) {
        await prisma.position.create({
          data: {
            startupId: startup.id,
            title: pos.title,
            description: pos.description,
          },
        });
      }
    }
  }

  const startupCount = await prisma.startup.count();
  const positionCount = await prisma.position.count();
  console.log(`Seeded ${startupCount} startups, ${positionCount} positions.`);

  // Create test user via Supabase Auth
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceKey || supabaseUrl.includes("[project-ref]")) {
    console.log("Supabase env vars not configured — skipping test user creation.");
    return;
  }

  const supabase = createClient(supabaseUrl, serviceKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  const { data: existingUsers } = await supabase.auth.admin.listUsers();
  const existing = existingUsers?.users.find((u) => u.email === TEST_USER_EMAIL);

  let userId: string;

  if (existing) {
    userId = existing.id;
    console.log(`Test user already exists: ${TEST_USER_EMAIL}`);
  } else {
    const { data, error } = await supabase.auth.admin.createUser({
      email: TEST_USER_EMAIL,
      password: TEST_USER_PASSWORD,
      email_confirm: true,
    });
    if (error) throw error;
    userId = data.user.id;
    console.log(`Created test user: ${TEST_USER_EMAIL}`);
  }

  // Upsert profile with completed onboarding
  await prisma.profile.upsert({
    where: { userId },
    create: {
      userId,
      skills: ["product", "growth", "data-analysis", "sql"],
      experienceYears: 4,
      onboardingAnswers: { initiative: 4, clarity: 5, commitment: 4 },
      attitudeScore: computeScore(4, 4, 5),
    },
    update: {
      skills: ["product", "growth", "data-analysis", "sql"],
      experienceYears: 4,
      onboardingAnswers: { initiative: 4, clarity: 5, commitment: 4 },
      attitudeScore: computeScore(4, 4, 5),
    },
  });

  // Upsert subscription and quota
  await prisma.subscription.upsert({
    where: { userId },
    create: { userId, type: "normal" },
    update: {},
  });

  await prisma.quota.upsert({
    where: { userId },
    create: { userId, applicationsUsed: 0, monthlyLimit: 10 },
    update: { applicationsUsed: 0 },
  });

  console.log(`Test user ready — email: ${TEST_USER_EMAIL}, password: ${TEST_USER_PASSWORD}`);
}

// Pure scoring function matching §5
function computeScore(experienceYears: number, initiative: number, clarity: number): number {
  const expN = (Math.min(experienceYears, 10) / 10) * 100;
  const initN = (initiative / 5) * 100;
  const clarN = (clarity / 5) * 100;
  return Math.round(expN * 0.4 + initN * 0.3 + clarN * 0.3);
}

// Stable ID lookup: find existing startup by name or return a fresh UUID
async function getOrCreateStartupId(name: string): Promise<string> {
  const existing = await prisma.startup.findFirst({ where: { name } });
  return existing?.id ?? crypto.randomUUID();
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
