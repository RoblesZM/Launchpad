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
  { name: "Agropay", description: "Plataforma de pagos digitales para agricultores en zonas rurales de LATAM. Permite recibir pagos de cooperativas, acceder a crédito y gestionar ingresos desde un celular básico.", stage: "MVP lanzado", positions: [
    { title: "Product Designer", description: "Diseña flujos de onboarding y transacciones para usuarios con baja alfabetización digital. Experiencia en diseño inclusivo requerida." },
    { title: "Backend Engineer", description: "Construye la capa de integración con operadores de telecomunicaciones y APIs de bancos rurales. Node.js o Go." },
    { title: "Growth Lead", description: "Diseña la estrategia de adquisición en campo: alianzas con cooperativas, ferias agrícolas y programas gubernamentales." },
  ]},
  { name: "LexIA", description: "IA legal para pequeñas empresas en México. Genera contratos, responde consultas laborales y alerta sobre riesgos regulatorios en tiempo real.", stage: "Primeros usuarios", positions: [
    { title: "ML Engineer", description: "Fine-tuning de LLMs sobre corpus legal mexicano. Experiencia con RAG y evaluación de calidad jurídica de outputs." },
    { title: "Fullstack Engineer", description: "Desarrolla el editor de contratos y el panel de alertas regulatorias. React + Next.js + Python backend." },
  ]},
  { name: "Fresco", description: "Marketplace B2B que conecta productores locales de alimentos con restaurantes y hoteles en Colombia. Elimina intermediarios y garantiza frescura mediante logística de última milla propia.", stage: "Primeros ingresos", positions: [
    { title: "Operations Lead", description: "Gestiona la red de productores y la operación logística. Experiencia en supply chain y operaciones de campo en Colombia." },
    { title: "Android Developer", description: "Desarrolla la app de entrega para conductores. Kotlin, optimización de batería y modo offline." },
    { title: "Data Analyst", description: "Modela la demanda por restaurante y temporada para reducir desperdicio. Python + SQL + Metabase." },
  ]},
  { name: "Edukana", description: "Plataforma de microlearning B2B para empresas que necesitan capacitar empleados en habilidades técnicas. Cursos de 5 minutos, gamificados, en español.", stage: "MVP en construcción", positions: [
    { title: "Content Lead", description: "Dirige la producción de cursos técnicos: currículum, guiones y QA pedagógico. Background en instructional design." },
    { title: "Fullstack Engineer", description: "Construye la plataforma LMS: player de video, sistema de badges, y analytics de completación. Next.js + Supabase." },
  ]},
  { name: "Cobro Fácil", description: "Herramienta de cobranza inteligente para pymes en Argentina. Automatiza recordatorios, gestiona planes de pago y predice riesgo de mora.", stage: "Solo idea", positions: [
    { title: "Cofounder Técnico", description: "Lidera la arquitectura y el desarrollo del producto. Equity. Buscamos alguien que haya construido productos SaaS antes." },
    { title: "Sales Engineer", description: "Cierra los primeros 50 clientes pyme y construye el playbook de ventas. Experiencia en ventas B2B en Argentina." },
  ]},
  { name: "Salud360", description: "Red de telemedicina especializada en salud mental para empresas en Chile. Conecta empleados con psicólogos en menos de 24 horas.", stage: "Primeros usuarios", positions: [
    { title: "Clinical Operations Manager", description: "Gestiona la red de psicólogos: onboarding, calidad clínica y cumplimiento regulatorio." },
    { title: "iOS Developer", description: "Desarrolla la app de videoconsultas con cifrado end-to-end y soporte de baja conectividad. Swift + WebRTC." },
    { title: "B2B Sales Lead", description: "Vende el beneficio corporativo a empresas de 200+ empleados en Chile." },
  ]},
  { name: "Tranzit", description: "Plataforma de movilidad para empresas: gestión de flotas, rutas optimizadas y reporte de huella de carbono.", stage: "MVP lanzado", positions: [
    { title: "Backend Engineer", description: "Diseña el motor de optimización de rutas y el sistema de tracking en tiempo real. Go o Rust preferido." },
    { title: "UX Researcher", description: "Investiga los flujos de gestión de flotas con coordinadores de transporte. Entrega prototipos testeados." },
  ]},
  { name: "PropTech Andino", description: "Plataforma de inversión fraccionada en bienes raíces comerciales en Perú y Colombia. Permite invertir desde USD 500 en propiedades prime.", stage: "Idea validada", positions: [
    { title: "Legal & Compliance Lead", description: "Estructura los vehículos de inversión y gestiona el cumplimiento regulatorio con SMV/SFC." },
    { title: "Frontend Engineer", description: "Construye el dashboard de portafolio y el flujo de inversión. React + TypeScript." },
    { title: "Real Estate Analyst", description: "Evalúa propiedades, modela retornos y elabora reportes para inversores." },
  ]},
  { name: "Huella Cero", description: "Software de gestión de huella de carbono y reporte ESG para empresas medianas en LATAM.", stage: "MVP en construcción", positions: [
    { title: "Sustainability Consultant", description: "Diseña la metodología de cálculo de emisiones y valida reportes contra estándares GRI y TCFD." },
    { title: "Data Engineer", description: "Construye los conectores con ERPs (SAP, Oracle) y las pipelines de ingesta. Python + dbt." },
  ]},
  { name: "Turista Local", description: "App de experiencias auténticas para turismo interno en LATAM. Conecta viajeros locales con guías comunitarios en destinos fuera del radar.", stage: "Primeros usuarios", positions: [
    { title: "Community Manager", description: "Recluta y onboardea guías comunitarios en Colombia, Perú y México." },
    { title: "React Native Developer", description: "Desarrolla la app móvil: búsqueda de experiencias, reservas y pagos. React Native + Expo." },
    { title: "Marketing Lead", description: "Diseña y ejecuta campañas de adquisición de viajeros. SEO, contenido y performance." },
  ]},
  { name: "FinEduca", description: "App de educación financiera con simuladores de inversión y ahorro para jóvenes de 18-30 años en LATAM. Gamificada, con retos semanales.", stage: "MVP lanzado", positions: [
    { title: "Product Manager", description: "Define el roadmap, gestiona el backlog y coordina lanzamientos con métricas de retención." },
    { title: "Backend Engineer", description: "Construye los simuladores financieros y el sistema de retos. Node.js + PostgreSQL." },
  ]},
  { name: "Konstrukt", description: "ERP simplificado para constructoras medianas en México. Gestión de proyectos, presupuestos, subcontratistas y avance de obra.", stage: "Primeros ingresos", positions: [
    { title: "Senior Fullstack Engineer", description: "Lidera el desarrollo de los módulos de presupuesto y avance de obra. React + Django." },
    { title: "Customer Success Lead", description: "Onboardea nuevas constructoras y reduce churn en los primeros 90 días." },
    { title: "Sales Representative", description: "Prospecta y cierra constructoras medianas en CDMX y Monterrey." },
  ]},
  { name: "Vetly", description: "Plataforma de gestión para clínicas veterinarias en Brasil. Historias clínicas digitales, agenda automatizada y facturación integrada.", stage: "Empresa funcionando", positions: [
    { title: "Android Developer", description: "Desarrolla la app para veterinarios: historia clínica offline-first. Kotlin + Room." },
    { title: "Data Analyst", description: "Construye el dashboard de métricas de clínica. SQL + Looker." },
  ]},
  { name: "Rekrut", description: "ATS con IA para startups y pymes en LATAM. Parseo de CVs, scoring automático de candidatos y workflow de entrevistas colaborativo.", stage: "Idea validada", positions: [
    { title: "NLP Engineer", description: "Construye el parser de CVs y el modelo de scoring de candidatos. Python + spaCy." },
    { title: "Product Designer", description: "Diseña el flujo de revisión de candidatos y la experiencia de entrevistadores." },
    { title: "Fullstack Engineer", description: "Desarrolla el pipeline de entrevistas y las integraciones con Google Calendar y Zoom." },
  ]},
  { name: "Bodega Digital", description: "Digitalización de tiendas de barrio en LATAM: punto de venta en tablet, inventario inteligente y acceso a crédito basado en ventas reales.", stage: "Primeros usuarios", positions: [
    { title: "Field Sales Representative", description: "Adquiere bodegas en Lima y Bogotá. Visitas en campo, demos y onboarding presencial." },
    { title: "React Native Developer", description: "Desarrolla el POS para tablet Android con soporte offline. React Native + SQLite." },
    { title: "Credit Risk Analyst", description: "Construye el modelo de scoring crediticio basado en historial de ventas." },
  ]},
];

let startupCount = 0;
let positionCount = 0;

for (const s of STARTUPS) {
  // Upsert startup by name
  const [existing] = await sql`SELECT id FROM startups WHERE name = ${s.name} LIMIT 1`;
  let startupId;

  if (existing) {
    await sql`UPDATE startups SET description=${s.description}, stage=${s.stage}, updated_at=NOW() WHERE id=${existing.id}`;
    startupId = existing.id;
  } else {
    const [created] = await sql`
      INSERT INTO startups (id, name, description, stage, created_at, updated_at)
      VALUES (gen_random_uuid(), ${s.name}, ${s.description}, ${s.stage}, NOW(), NOW())
      RETURNING id
    `;
    startupId = created.id;
    startupCount++;
  }

  for (const p of s.positions) {
    const [existingPos] = await sql`SELECT id FROM positions WHERE startup_id=${startupId} AND title=${p.title} LIMIT 1`;
    if (!existingPos) {
      await sql`INSERT INTO positions (id, startup_id, title, description, created_at, updated_at) VALUES (gen_random_uuid(), ${startupId}, ${p.title}, ${p.description}, NOW(), NOW())`;
      positionCount++;
    }
  }
}

const [{ count: totalStartups }] = await sql`SELECT COUNT(*) as count FROM startups`;
const [{ count: totalPositions }] = await sql`SELECT COUNT(*) as count FROM positions`;

await sql.end();
console.log(`\n✓ Seed done.`);
console.log(`  Startups insertados: ${startupCount} | Total en DB: ${totalStartups}`);
console.log(`  Positions insertadas: ${positionCount} | Total en DB: ${totalPositions}`);
