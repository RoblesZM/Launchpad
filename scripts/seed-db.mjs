// Seeds 15 LATAM startups with 2-4 positions each.
// Run: node scripts/seed-db.mjs
import postgres from "postgres";
import * as dotenv from "dotenv";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: join(__dirname, "../.env") });

const sql = postgres(process.env.DIRECT_URL, { ssl: "require", max: 1 });

const STARTUPS = [
  { name: "Agropay", description: "Plataforma de pagos digitales para agricultores en zonas rurales de LATAM.", stage: "MVP lanzado", location: "Colombia", positions: [
    { title: "Product Designer", description: "Diseña flujos de onboarding y transacciones para usuarios con baja alfabetización digital.", skills: ["Diseño UX", "Product"], compensation: "Equity", timeCommitment: "20+ h/sem", remote: true },
    { title: "Backend Engineer", description: "Construye la capa de integración con operadores de telecomunicaciones y APIs de bancos rurales.", skills: ["Backend"], compensation: "Equity + sueldo", timeCommitment: "20+ h/sem", remote: true },
    { title: "Growth Lead", description: "Diseña la estrategia de adquisición en campo: alianzas con cooperativas y ferias agrícolas.", skills: ["Growth", "Marketing"], compensation: "Equity", timeCommitment: "10–20 h/sem", remote: false },
  ]},
  { name: "LexIA", description: "IA legal para pequeñas empresas en México. Contratos, consultas laborales y alertas regulatorias.", stage: "Primeros usuarios", location: "México", positions: [
    { title: "ML Engineer", description: "Fine-tuning de LLMs sobre corpus legal mexicano. Experiencia con RAG y evaluación jurídica.", skills: ["Backend", "Data / Analytics"], compensation: "Equity + sueldo", timeCommitment: "20+ h/sem", remote: true },
    { title: "Fullstack Engineer", description: "Editor de contratos y panel de alertas. React + Next.js + Python backend.", skills: ["Fullstack", "Frontend"], compensation: "Equity", timeCommitment: "20+ h/sem", remote: true },
  ]},
  { name: "Fresco", description: "Marketplace B2B que conecta productores locales con restaurantes en Colombia. Sin intermediarios.", stage: "Primeros ingresos", location: "Colombia", positions: [
    { title: "Operations Lead", description: "Gestiona la red de productores y la operación logística de última milla.", skills: ["Operaciones"], compensation: "Equity + sueldo", timeCommitment: "20+ h/sem", remote: false },
    { title: "Android Developer", description: "Desarrolla la app de entrega para conductores. Kotlin, modo offline.", skills: ["Backend"], compensation: "Equity", timeCommitment: "20+ h/sem", remote: true },
    { title: "Data Analyst", description: "Modela la demanda por restaurante y temporada para reducir desperdicio.", skills: ["Data / Analytics"], compensation: "Equity", timeCommitment: "10–20 h/sem", remote: true },
  ]},
  { name: "Edukana", description: "Microlearning B2B para empresas. Cursos de 5 minutos, gamificados, en español.", stage: "MVP en construcción", location: "Remoto LATAM", positions: [
    { title: "Content Lead", description: "Dirige la producción de cursos técnicos: currículum, guiones y QA pedagógico.", skills: ["Product", "Marketing"], compensation: "Equity", timeCommitment: "10–20 h/sem", remote: true },
    { title: "Fullstack Engineer", description: "Construye el LMS: player de video, sistema de badges y analytics de completación.", skills: ["Fullstack"], compensation: "Equity + sueldo", timeCommitment: "20+ h/sem", remote: true },
  ]},
  { name: "Cobro Fácil", description: "Cobranza inteligente para pymes en Argentina. Recordatorios automáticos y predicción de mora.", stage: "Solo idea", location: "Argentina", positions: [
    { title: "Cofounder Técnico", description: "Lidera la arquitectura y el desarrollo. Equity. Buscamos a alguien que haya construido SaaS antes.", skills: ["Fullstack", "Backend"], compensation: "Equity", timeCommitment: "20+ h/sem", remote: true },
    { title: "Sales Engineer", description: "Cierra los primeros 50 clientes pyme. Playbook de ventas B2B en Argentina.", skills: ["Ventas B2B"], compensation: "Equity + comisión", timeCommitment: "20+ h/sem", remote: false },
  ]},
  { name: "Salud360", description: "Telemedicina de salud mental para empresas en Chile. Psicólogos en menos de 24 horas.", stage: "Primeros usuarios", location: "Chile", positions: [
    { title: "Clinical Operations Manager", description: "Gestiona la red de psicólogos: onboarding, calidad clínica y cumplimiento regulatorio.", skills: ["Operaciones"], compensation: "Sueldo", timeCommitment: "20+ h/sem", remote: false },
    { title: "iOS Developer", description: "Videoconsultas con cifrado end-to-end y soporte de baja conectividad. Swift + WebRTC.", skills: ["Frontend"], compensation: "Equity + sueldo", timeCommitment: "20+ h/sem", remote: true },
    { title: "B2B Sales Lead", description: "Vende el beneficio corporativo a empresas de 200+ empleados en Chile.", skills: ["Ventas B2B"], compensation: "Sueldo + comisión", timeCommitment: "20+ h/sem", remote: false },
  ]},
  { name: "Tranzit", description: "Movilidad para empresas: flotas, rutas optimizadas y reporte de huella de carbono.", stage: "MVP lanzado", location: "Remoto LATAM", positions: [
    { title: "Backend Engineer", description: "Motor de optimización de rutas y tracking en tiempo real. Go o Rust preferido.", skills: ["Backend"], compensation: "Equity + sueldo", timeCommitment: "20+ h/sem", remote: true },
    { title: "UX Researcher", description: "Investiga flujos de gestión de flotas con coordinadores de transporte.", skills: ["Diseño UX", "Product"], compensation: "Equity", timeCommitment: "10–20 h/sem", remote: true },
  ]},
  { name: "PropTech Andino", description: "Inversión fraccionada en bienes raíces comerciales en Perú y Colombia desde USD 500.", stage: "Idea validada", location: "Perú / Colombia", positions: [
    { title: "Legal & Compliance Lead", description: "Estructura los vehículos de inversión y gestiona el cumplimiento regulatorio con SMV/SFC.", skills: ["Legal"], compensation: "Equity", timeCommitment: "10–20 h/sem", remote: false },
    { title: "Frontend Engineer", description: "Dashboard de portafolio y flujo de inversión. React + TypeScript.", skills: ["Frontend"], compensation: "Equity + sueldo", timeCommitment: "20+ h/sem", remote: true },
    { title: "Real Estate Analyst", description: "Evalúa propiedades, modela retornos y elabora reportes para inversores.", skills: ["Finanzas", "Data / Analytics"], compensation: "Equity", timeCommitment: "10–20 h/sem", remote: true },
  ]},
  { name: "Huella Cero", description: "Software ESG para empresas medianas en LATAM. Cálculo de huella de carbono y reportes GRI.", stage: "MVP en construcción", location: "Remoto LATAM", positions: [
    { title: "Sustainability Consultant", description: "Diseña la metodología de cálculo y valida reportes contra estándares GRI y TCFD.", skills: ["Operaciones"], compensation: "Equity", timeCommitment: "10–20 h/sem", remote: true },
    { title: "Data Engineer", description: "Conectores con ERPs (SAP, Oracle) y pipelines de ingesta. Python + dbt.", skills: ["Data / Analytics", "Backend"], compensation: "Equity + sueldo", timeCommitment: "20+ h/sem", remote: true },
  ]},
  { name: "Turista Local", description: "Experiencias auténticas para turismo interno en LATAM. Guías comunitarios, destinos off-radar.", stage: "Primeros usuarios", location: "LATAM", positions: [
    { title: "Community Manager", description: "Recluta y onboardea guías comunitarios en Colombia, Perú y México.", skills: ["Marketing", "Operaciones"], compensation: "Equity", timeCommitment: "10–20 h/sem", remote: true },
    { title: "React Native Developer", description: "App móvil: búsqueda de experiencias, reservas y pagos. React Native + Expo.", skills: ["Frontend", "Fullstack"], compensation: "Equity + sueldo", timeCommitment: "20+ h/sem", remote: true },
    { title: "Marketing Lead", description: "Campañas de adquisición de viajeros. SEO, contenido y performance.", skills: ["Marketing", "Growth"], compensation: "Equity", timeCommitment: "10–20 h/sem", remote: true },
  ]},
  { name: "FinEduca", description: "Educación financiera gamificada para jóvenes 18-30 en LATAM. Simuladores y retos semanales.", stage: "MVP lanzado", location: "Remoto LATAM", positions: [
    { title: "Product Manager", description: "Define el roadmap y gestiona el backlog con métricas de retención.", skills: ["Product"], compensation: "Equity + sueldo", timeCommitment: "20+ h/sem", remote: true },
    { title: "Backend Engineer", description: "Simuladores financieros y sistema de retos. Node.js + PostgreSQL.", skills: ["Backend"], compensation: "Equity + sueldo", timeCommitment: "20+ h/sem", remote: true },
  ]},
  { name: "Konstrukt", description: "ERP simplificado para constructoras medianas en México. Proyectos, presupuestos y avance de obra.", stage: "Primeros ingresos", location: "México", positions: [
    { title: "Senior Fullstack Engineer", description: "Lidera el desarrollo de módulos de presupuesto y avance de obra. React + Django.", skills: ["Fullstack"], compensation: "Sueldo + equity", timeCommitment: "20+ h/sem", remote: true },
    { title: "Customer Success Lead", description: "Onboardea nuevas constructoras y reduce churn en los primeros 90 días.", skills: ["Operaciones"], compensation: "Sueldo + comisión", timeCommitment: "20+ h/sem", remote: false },
    { title: "Sales Representative", description: "Prospecta y cierra constructoras medianas en CDMX y Monterrey.", skills: ["Ventas B2B"], compensation: "Sueldo + comisión", timeCommitment: "20+ h/sem", remote: false },
  ]},
  { name: "Vetly", description: "Gestión para clínicas veterinarias en Brasil. Historias clínicas, agenda y facturación.", stage: "Empresa funcionando", location: "Brasil", positions: [
    { title: "Android Developer", description: "App para veterinarios con historia clínica offline-first. Kotlin + Room.", skills: ["Frontend"], compensation: "Sueldo", timeCommitment: "20+ h/sem", remote: true },
    { title: "Data Analyst", description: "Dashboard de métricas de clínica. SQL + Looker.", skills: ["Data / Analytics"], compensation: "Sueldo", timeCommitment: "20+ h/sem", remote: true },
  ]},
  { name: "Rekrut", description: "ATS con IA para startups y pymes en LATAM. Scoring de candidatos y workflow colaborativo.", stage: "Idea validada", location: "Remoto LATAM", positions: [
    { title: "NLP Engineer", description: "Parser de CVs y modelo de scoring de candidatos. Python + spaCy.", skills: ["Backend", "Data / Analytics"], compensation: "Equity + sueldo", timeCommitment: "20+ h/sem", remote: true },
    { title: "Product Designer", description: "Diseña el flujo de revisión de candidatos y la experiencia de entrevistadores.", skills: ["Diseño UX", "Product"], compensation: "Equity", timeCommitment: "10–20 h/sem", remote: true },
    { title: "Fullstack Engineer", description: "Pipeline de entrevistas e integraciones con Google Calendar y Zoom.", skills: ["Fullstack"], compensation: "Equity + sueldo", timeCommitment: "20+ h/sem", remote: true },
  ]},
  { name: "Bodega Digital", description: "Digitalización de tiendas de barrio en LATAM: POS, inventario inteligente y acceso a crédito.", stage: "Primeros usuarios", location: "Perú / Colombia", positions: [
    { title: "Field Sales Representative", description: "Adquiere bodegas en Lima y Bogotá. Visitas en campo, demos y onboarding presencial.", skills: ["Ventas B2B"], compensation: "Sueldo + comisión", timeCommitment: "20+ h/sem", remote: false },
    { title: "React Native Developer", description: "POS para tablet Android con soporte offline. React Native + SQLite.", skills: ["Frontend", "Fullstack"], compensation: "Equity + sueldo", timeCommitment: "20+ h/sem", remote: true },
    { title: "Credit Risk Analyst", description: "Modelo de scoring crediticio basado en historial de ventas.", skills: ["Data / Analytics", "Finanzas"], compensation: "Equity", timeCommitment: "10–20 h/sem", remote: true },
  ]},
];

let startupCount = 0;
let positionCount = 0;

for (const s of STARTUPS) {
  const [existing] = await sql`SELECT id FROM startups WHERE name = ${s.name} LIMIT 1`;
  let startupId;

  if (existing) {
    await sql`UPDATE startups SET description=${s.description}, stage=${s.stage}, location=${s.location ?? null}, updated_at=NOW() WHERE id=${existing.id}`;
    startupId = existing.id;
  } else {
    const [created] = await sql`
      INSERT INTO startups (id, name, description, stage, location, created_at, updated_at)
      VALUES (gen_random_uuid(), ${s.name}, ${s.description}, ${s.stage}, ${s.location ?? null}, NOW(), NOW())
      RETURNING id
    `;
    startupId = created.id;
    startupCount++;
  }

  for (const p of s.positions) {
    const [existingPos] = await sql`SELECT id FROM positions WHERE startup_id=${startupId} AND title=${p.title} LIMIT 1`;
    if (!existingPos) {
      await sql`
        INSERT INTO positions (id, startup_id, title, description, skills, compensation, time_commitment, remote, created_at, updated_at)
        VALUES (
          gen_random_uuid(), ${startupId}, ${p.title}, ${p.description},
          ${JSON.stringify(p.skills)}::jsonb,
          ${p.compensation ?? null}, ${p.timeCommitment ?? null}, ${p.remote},
          NOW(), NOW()
        )
      `;
      positionCount++;
    } else {
      await sql`
        UPDATE positions SET
          description=${p.description},
          skills=${JSON.stringify(p.skills)}::jsonb,
          compensation=${p.compensation ?? null},
          time_commitment=${p.timeCommitment ?? null},
          remote=${p.remote},
          updated_at=NOW()
        WHERE id=${existingPos.id}
      `;
    }
  }
}

const [{ count: totalStartups }] = await sql`SELECT COUNT(*) as count FROM startups`;
const [{ count: totalPositions }] = await sql`SELECT COUNT(*) as count FROM positions`;

await sql.end();
console.log(`\n✓ Seed done.`);
console.log(`  Startups insertados: ${startupCount} | Total en DB: ${totalStartups}`);
console.log(`  Positions insertadas: ${positionCount} | Total en DB: ${totalPositions}`);
