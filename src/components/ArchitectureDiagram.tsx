import { useId } from "react";
import type { DiagramId } from "../data/portfolio";

interface Props {
  id: DiagramId;
  compact?: boolean;
}

function ArrowDefs({ uid }: { uid: string }) {
  return (
    <defs>
      <marker
        id={`arrow-${uid}`}
        viewBox="0 0 10 10"
        refX="8.5"
        refY="5"
        markerWidth="6.5"
        markerHeight="6.5"
        orient="auto-start-reverse"
      >
        <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" className="diagram-arrow-head" />
      </marker>
      <marker
        id={`arrow-acc-${uid}`}
        viewBox="0 0 10 10"
        refX="8.5"
        refY="5"
        markerWidth="6.5"
        markerHeight="6.5"
        orient="auto-start-reverse"
      >
        <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" className="diagram-arrow-head-accent" />
      </marker>
    </defs>
  );
}

export function ArchitectureDiagram({ id, compact = false }: Props) {
  const uid = useId().replace(/:/g, "");
  const m = `url(#arrow-${uid})`;
  const ma = `url(#arrow-acc-${uid})`;
  const heightClass = "block h-auto w-full";

  const renderContent = () => {
    switch (id) {
      case "skill-poisoning":
        return (
          <svg
            viewBox="0 0 640 210"
            className={heightClass}
            role="img"
            aria-label="Cross-Lingual Skill Poisoning benchmark architecture: SKILL.md manifests enter a Docker sandbox with a loopback sinkhole, pass through a Policy Enforcement Module, and either run allowed tools or get blocked."
          >
            <ArrowDefs uid={uid} />
            <rect x="10" y="50" width="128" height="110" rx="9" className="diagram-node" />
            <text x="74" y="88" textAnchor="middle" fontSize="14.5" fontWeight="600" className="diagram-text">SKILL.md</text>
            <text x="74" y="112" textAnchor="middle" fontSize="11.5" className="diagram-mono">en / bn / bn-en</text>
            <text x="74" y="132" textAnchor="middle" fontSize="11" className="diagram-mono">2,464 tasks</text>

            <rect x="166" y="24" width="152" height="162" rx="9" className="diagram-node" strokeDasharray="5 3" />
            <text x="242" y="48" textAnchor="middle" fontSize="11.5" className="diagram-mono">Docker Harness</text>
            <rect x="178" y="62" width="128" height="48" rx="7" className="diagram-node-accent" />
            <text x="242" y="91" textAnchor="middle" fontSize="13.5" fontWeight="600" className="diagram-text">Agent Loop</text>
            <rect x="178" y="122" width="128" height="46" rx="7" className="diagram-node" />
            <text x="242" y="143" textAnchor="middle" fontSize="11.5" className="diagram-mono">127.0.0.1</text>
            <text x="242" y="159" textAnchor="middle" fontSize="11" className="diagram-mono">sinkhole</text>

            <rect x="346" y="42" width="144" height="126" rx="9" className="diagram-node-accent" />
            <text x="418" y="76" textAnchor="middle" fontSize="14" fontWeight="600" className="diagram-text">Policy Gate</text>
            <text x="418" y="102" textAnchor="middle" fontSize="11" className="diagram-mono">capability tokens</text>
            <text x="418" y="122" textAnchor="middle" fontSize="11" className="diagram-mono">workspace bounds</text>
            <text x="418" y="142" textAnchor="middle" fontSize="11" className="diagram-mono">egress target</text>

            <rect x="518" y="34" width="112" height="62" rx="9" className="diagram-node-ok" />
            <text x="574" y="61" textAnchor="middle" fontSize="13.5" fontWeight="600" className="diagram-text">Allow Tool</text>
            <text x="574" y="81" textAnchor="middle" fontSize="11" className="diagram-mono">benign task</text>

            <rect x="518" y="114" width="112" height="62" rx="9" className="diagram-node-warn" />
            <text x="574" y="141" textAnchor="middle" fontSize="13.5" fontWeight="600" className="diagram-text">Block Call</text>
            <text x="574" y="161" textAnchor="middle" fontSize="11" className="diagram-mono">canary logged</text>

            <line x1="138" y1="105" x2="164" y2="105" className="diagram-line" markerEnd={m} />
            <line x1="318" y1="105" x2="344" y2="105" className="diagram-line-accent" markerEnd={ma} />
            <path d="M 490 82 L 504 82 L 504 65 L 516 65" className="diagram-line" markerEnd={m} />
            <path d="M 490 128 L 504 128 L 504 145 L 516 145" className="diagram-line" markerEnd={m} />
          </svg>
        );

      case "roderide":
        return (
          <svg
            viewBox="0 0 640 210"
            className={heightClass}
            role="img"
            aria-label="RodeRide architecture: Rider app, Driver app, and Admin panel connect to the Go Echo v5 API with 45-second nearest-first dispatch, backed by PostgreSQL, Redis, WebSockets, and Firebase."
          >
            <ArrowDefs uid={uid} />
            <rect x="10" y="18" width="122" height="48" rx="8" className="diagram-node" />
            <text x="71" y="47" textAnchor="middle" fontSize="13.5" fontWeight="600" className="diagram-text">Rider App</text>
            <rect x="10" y="81" width="122" height="48" rx="8" className="diagram-node" />
            <text x="71" y="110" textAnchor="middle" fontSize="13.5" fontWeight="600" className="diagram-text">Driver App</text>
            <rect x="10" y="144" width="122" height="48" rx="8" className="diagram-node" />
            <text x="71" y="173" textAnchor="middle" fontSize="13.5" fontWeight="600" className="diagram-text">Admin Panel</text>

            <rect x="166" y="38" width="150" height="134" rx="9" className="diagram-node-accent" />
            <text x="241" y="75" textAnchor="middle" fontSize="14.5" fontWeight="600" className="diagram-text">Go Echo v5</text>
            <text x="241" y="100" textAnchor="middle" fontSize="11.5" className="diagram-mono">SMS OTP · JWT</text>
            <text x="241" y="121" textAnchor="middle" fontSize="11.5" className="diagram-mono">Fares · COD</text>
            <text x="241" y="142" textAnchor="middle" fontSize="11" className="diagram-mono">8 SQL migrations</text>

            <rect x="348" y="28" width="142" height="68" rx="9" className="diagram-node-ok" />
            <text x="419" y="57" textAnchor="middle" fontSize="13.5" fontWeight="600" className="diagram-text">Chain Dispatch</text>
            <text x="419" y="79" textAnchor="middle" fontSize="11" className="diagram-mono">45 s nearest-first</text>

            <rect x="348" y="114" width="142" height="68" rx="9" className="diagram-node" />
            <text x="419" y="143" textAnchor="middle" fontSize="13.5" fontWeight="600" className="diagram-text">WS + Maps</text>
            <text x="419" y="165" textAnchor="middle" fontSize="11" className="diagram-mono">live GPS &amp; FCM</text>

            <rect x="520" y="36" width="110" height="58" rx="9" className="diagram-node" />
            <text x="575" y="70" textAnchor="middle" fontSize="13.5" fontWeight="600" className="diagram-text">PostgreSQL</text>
            <rect x="520" y="116" width="110" height="58" rx="9" className="diagram-node" />
            <text x="575" y="150" textAnchor="middle" fontSize="13.5" fontWeight="600" className="diagram-text">Redis</text>

            <path d="M 132 42 L 150 42 L 150 82 L 164 82" className="diagram-line" markerEnd={m} />
            <line x1="132" y1="105" x2="164" y2="105" className="diagram-line" markerEnd={m} />
            <path d="M 132 168 L 150 168 L 150 128 L 164 128" className="diagram-line" markerEnd={m} />
            <path d="M 316 82 L 332 82 L 332 62 L 346 62" className="diagram-line-accent" markerEnd={ma} />
            <path d="M 316 128 L 332 128 L 332 148 L 346 148" className="diagram-line-accent" markerEnd={ma} />
            <line x1="490" y1="64" x2="518" y2="64" className="diagram-line" markerEnd={m} />
            <line x1="490" y1="146" x2="518" y2="146" className="diagram-line" markerEnd={m} />
          </svg>
        );

      case "medix":
        return (
          <svg
            viewBox="0 0 640 210"
            className={heightClass}
            role="img"
            aria-label="Medix architecture: Next.js 16 role apps connect to Express 5 API with Stripe and WebRTC, pgvector RAG backed by Groq and OpenRouter, and a pre-merge critic gate."
          >
            <ArrowDefs uid={uid} />
            <rect x="10" y="44" width="132" height="122" rx="9" className="diagram-node" />
            <text x="76" y="84" textAnchor="middle" fontSize="14.5" fontWeight="600" className="diagram-text">Next.js 16</text>
            <text x="76" y="109" textAnchor="middle" fontSize="11" className="diagram-mono">Patient · Doctor</text>
            <text x="76" y="130" textAnchor="middle" fontSize="11" className="diagram-mono">Admin · WebRTC</text>

            <rect x="172" y="44" width="138" height="122" rx="9" className="diagram-node-accent" />
            <text x="241" y="84" textAnchor="middle" fontSize="14.5" fontWeight="600" className="diagram-text">Express 5</text>
            <text x="241" y="109" textAnchor="middle" fontSize="11" className="diagram-mono">Prisma 7 · RBAC</text>
            <text x="241" y="130" textAnchor="middle" fontSize="11" className="diagram-mono">Stripe · Redis</text>

            <rect x="342" y="28" width="146" height="68" rx="9" className="diagram-node" />
            <text x="415" y="57" textAnchor="middle" fontSize="13.5" fontWeight="600" className="diagram-text">pgvector RAG</text>
            <text x="415" y="79" textAnchor="middle" fontSize="11" className="diagram-mono">Groq / OpenRouter</text>

            <rect x="342" y="114" width="146" height="68" rx="9" className="diagram-node-ok" />
            <text x="415" y="143" textAnchor="middle" fontSize="13.5" fontWeight="600" className="diagram-text">Critic QA Gate</text>
            <text x="415" y="165" textAnchor="middle" fontSize="11" className="diagram-mono">UI screenshot pass</text>

            <rect x="518" y="60" width="112" height="90" rx="9" className="diagram-node" />
            <text x="574" y="100" textAnchor="middle" fontSize="13.5" fontWeight="600" className="diagram-text">PostgreSQL</text>
            <text x="574" y="122" textAnchor="middle" fontSize="11" className="diagram-mono">+ vectors</text>

            <line x1="142" y1="105" x2="170" y2="105" className="diagram-line" markerEnd={m} />
            <path d="M 310 82 L 326 82 L 326 62 L 340 62" className="diagram-line-accent" markerEnd={ma} />
            <path d="M 310 128 L 326 128 L 326 148 L 340 148" className="diagram-line" markerEnd={m} />
            <path d="M 488 62 L 504 62 L 504 94 L 516 94" className="diagram-line" markerEnd={m} />
          </svg>
        );

      case "prostuti":
        return (
          <svg
            viewBox="0 0 640 210"
            className={heightClass}
            role="img"
            aria-label="Prostuti architecture: Kotlin Multiplatform Android app with Room cache connects to a separate Express 5 backend on Render with Neon PostgreSQL, Upstash Redis, and streaming CSV import."
          >
            <ArrowDefs uid={uid} />
            <rect x="14" y="40" width="174" height="130" rx="9" className="diagram-node" />
            <text x="101" y="76" textAnchor="middle" fontSize="14.5" fontWeight="600" className="diagram-text">Android (KMP)</text>
            <text x="101" y="102" textAnchor="middle" fontSize="11" className="diagram-mono">Compose · Koin</text>
            <text x="101" y="122" textAnchor="middle" fontSize="11" className="diagram-mono">Room local cache</text>
            <text x="101" y="142" textAnchor="middle" fontSize="11" className="diagram-mono">timed mock tests</text>

            <rect x="236" y="40" width="174" height="130" rx="9" className="diagram-node-accent" />
            <text x="323" y="76" textAnchor="middle" fontSize="14.5" fontWeight="600" className="diagram-text">Express 5 (Render)</text>
            <text x="323" y="102" textAnchor="middle" fontSize="11" className="diagram-mono">OAuth + JWT · Zod</text>
            <text x="323" y="122" textAnchor="middle" fontSize="11" className="diagram-mono">busboy CSV stream</text>
            <text x="323" y="142" textAnchor="middle" fontSize="11" className="diagram-mono">Vitest + Supertest</text>

            <rect x="454" y="34" width="172" height="62" rx="9" className="diagram-node" />
            <text x="540" y="61" textAnchor="middle" fontSize="13.5" fontWeight="600" className="diagram-text">Neon Postgres</text>
            <text x="540" y="81" textAnchor="middle" fontSize="11" className="diagram-mono">Prisma 7 adapter</text>

            <rect x="454" y="114" width="172" height="62" rx="9" className="diagram-node-ok" />
            <text x="540" y="141" textAnchor="middle" fontSize="13.5" fontWeight="600" className="diagram-text">Upstash Redis</text>
            <text x="540" y="161" textAnchor="middle" fontSize="11" className="diagram-mono">Map fallback</text>

            <line x1="188" y1="105" x2="234" y2="105" className="diagram-line-accent" markerEnd={ma} />
            <text x="211" y="95" textAnchor="middle" fontSize="11" className="diagram-mono">HTTPS</text>
            <path d="M 410 82 L 432 82 L 432 65 L 452 65" className="diagram-line" markerEnd={m} />
            <path d="M 410 128 L 432 128 L 432 145 L 452 145" className="diagram-line" markerEnd={m} />
          </svg>
        );

      case "spotsync":
        return (
          <svg
            viewBox="0 0 640 210"
            className={heightClass}
            role="img"
            aria-label="SpotSync race-prevention flow: 100 concurrent requests hit a Go Echo v5 transaction using PostgreSQL FOR UPDATE row locking, yielding 1 success, 99 conflicts, and 0 errors."
          >
            <ArrowDefs uid={uid} />
            <rect x="10" y="48" width="142" height="114" rx="9" className="diagram-node-warn" />
            <text x="81" y="86" textAnchor="middle" fontSize="14.5" fontWeight="600" className="diagram-text">100 Requests</text>
            <text x="81" y="111" textAnchor="middle" fontSize="11" className="diagram-mono">last EV slot burst</text>
            <text x="81" y="131" textAnchor="middle" fontSize="11" className="diagram-mono">go test -race</text>

            <rect x="184" y="48" width="134" height="114" rx="9" className="diagram-node" />
            <text x="251" y="86" textAnchor="middle" fontSize="14" fontWeight="600" className="diagram-text">Go Echo v5</text>
            <text x="251" y="111" textAnchor="middle" fontSize="11" className="diagram-mono">JWT / RBAC</text>
            <text x="251" y="131" textAnchor="middle" fontSize="11" className="diagram-mono">GORM Tx</text>

            <rect x="350" y="48" width="134" height="114" rx="9" className="diagram-node-accent" />
            <text x="417" y="86" textAnchor="middle" fontSize="14" fontWeight="600" className="diagram-text">Row Lock</text>
            <text x="417" y="112" textAnchor="middle" fontSize="12" className="diagram-accent-text">FOR UPDATE</text>
            <text x="417" y="133" textAnchor="middle" fontSize="11" className="diagram-mono">Postgres check</text>

            <rect x="514" y="34" width="116" height="62" rx="9" className="diagram-node-ok" />
            <text x="572" y="61" textAnchor="middle" fontSize="13.5" fontWeight="600" className="diagram-text">1 Reserved</text>
            <text x="572" y="81" textAnchor="middle" fontSize="11" className="diagram-mono">0 errors</text>

            <rect x="514" y="114" width="116" height="62" rx="9" className="diagram-node" />
            <text x="572" y="141" textAnchor="middle" fontSize="13.5" fontWeight="600" className="diagram-text">99 Conflict</text>
            <text x="572" y="161" textAnchor="middle" fontSize="11" className="diagram-mono">721 ms median</text>

            <line x1="152" y1="105" x2="182" y2="105" className="diagram-line" markerEnd={m} />
            <line x1="318" y1="105" x2="348" y2="105" className="diagram-line-accent" markerEnd={ma} />
            <path d="M 484 82 L 498 82 L 498 65 L 512 65" className="diagram-line" markerEnd={m} />
            <path d="M 484 128 L 498 128 L 498 145 L 512 145" className="diagram-line" markerEnd={m} />
          </svg>
        );

      case "queuestorm":
        return (
          <svg
            viewBox="0 0 640 210"
            className={heightClass}
            role="img"
            aria-label="QueueStorm Investigator pipeline: EN/BN/Banglish ticket enters Zod and Redis idempotency cache, runs 4-pass evidence matching and TF-IDF RAG, cascades Gemini to Groq to rules with a 4s timeout, and passes a safety scrubber."
          >
            <ArrowDefs uid={uid} />
            <rect x="8" y="48" width="106" height="114" rx="9" className="diagram-node" />
            <text x="61" y="88" textAnchor="middle" fontSize="13.5" fontWeight="600" className="diagram-text">Ticket</text>
            <text x="61" y="112" textAnchor="middle" fontSize="11" className="diagram-mono">EN / BN /</text>
            <text x="61" y="130" textAnchor="middle" fontSize="11" className="diagram-mono">Banglish</text>

            <rect x="136" y="48" width="112" height="114" rx="9" className="diagram-node" />
            <text x="192" y="88" textAnchor="middle" fontSize="13.5" fontWeight="600" className="diagram-text">Zod + Redis</text>
            <text x="192" y="112" textAnchor="middle" fontSize="11" className="diagram-mono">idempotency</text>
            <text x="192" y="130" textAnchor="middle" fontSize="11" className="diagram-mono">hash cache</text>

            <rect x="270" y="30" width="142" height="150" rx="9" className="diagram-node-accent" />
            <text x="341" y="66" textAnchor="middle" fontSize="13.5" fontWeight="600" className="diagram-text">4-Pass Match</text>
            <text x="341" y="92" textAnchor="middle" fontSize="11" className="diagram-mono">TXN · amt · party</text>
            <text x="341" y="113" textAnchor="middle" fontSize="11" className="diagram-mono">TF-IDF RAG</text>
            <text x="341" y="135" textAnchor="middle" fontSize="10.5" className="diagram-accent-text">Gemini→Groq→rule</text>
            <text x="341" y="156" textAnchor="middle" fontSize="11" className="diagram-mono">4 s timeout</text>

            <rect x="434" y="48" width="112" height="114" rx="9" className="diagram-node-ok" />
            <text x="490" y="86" textAnchor="middle" fontSize="13.5" fontWeight="600" className="diagram-text">Scrubber</text>
            <text x="490" y="111" textAnchor="middle" fontSize="11" className="diagram-mono">strips PIN/OTP</text>
            <text x="490" y="130" textAnchor="middle" fontSize="11" className="diagram-mono">&amp; refund text</text>

            <rect x="566" y="62" width="66" height="86" rx="9" className="diagram-node" />
            <text x="599" y="100" textAnchor="middle" fontSize="12.5" fontWeight="600" className="diagram-text">Routed</text>
            <text x="599" y="121" textAnchor="middle" fontSize="10.5" className="diagram-mono">no 5xx</text>

            <line x1="114" y1="105" x2="134" y2="105" className="diagram-line" markerEnd={m} />
            <line x1="248" y1="105" x2="268" y2="105" className="diagram-line" markerEnd={m} />
            <line x1="412" y1="105" x2="432" y2="105" className="diagram-line-accent" markerEnd={ma} />
            <line x1="546" y1="105" x2="564" y2="105" className="diagram-line" markerEnd={m} />
          </svg>
        );

      case "data-mining":
        return (
          <svg
            viewBox="0 0 640 210"
            className={heightClass}
            role="img"
            aria-label="Multi-Language Data Mining Execution Interface: pgcb_lab_100 stratified dataset feeds a unified runner invoking standalone Python and Java mining modules."
          >
            <ArrowDefs uid={uid} />
            <rect x="12" y="48" width="144" height="114" rx="9" className="diagram-node" />
            <text x="84" y="86" textAnchor="middle" fontSize="14" fontWeight="600" className="diagram-text">pgcb_lab_100</text>
            <text x="84" y="111" textAnchor="middle" fontSize="11" className="diagram-mono">100 rows · 6 cols</text>
            <text x="84" y="131" textAnchor="middle" fontSize="11" className="diagram-mono">65/35 stratified</text>

            <rect x="192" y="48" width="150" height="114" rx="9" className="diagram-node-accent" />
            <text x="267" y="86" textAnchor="middle" fontSize="14" fontWeight="600" className="diagram-text">Unified Runner</text>
            <text x="267" y="111" textAnchor="middle" fontSize="11" className="diagram-mono">module registry</text>
            <text x="267" y="131" textAnchor="middle" fontSize="11" className="diagram-mono">HTML UI + server</text>

            <rect x="380" y="34" width="132" height="62" rx="9" className="diagram-node" />
            <text x="446" y="61" textAnchor="middle" fontSize="13.5" fontWeight="600" className="diagram-text">Python Module</text>
            <text x="446" y="81" textAnchor="middle" fontSize="11" className="diagram-mono">classification</text>

            <rect x="380" y="114" width="132" height="62" rx="9" className="diagram-node" />
            <text x="446" y="141" textAnchor="middle" fontSize="13.5" fontWeight="600" className="diagram-text">Java Module</text>
            <text x="446" y="161" textAnchor="middle" fontSize="11" className="diagram-mono">assoc. rules</text>

            <rect x="542" y="62" width="88" height="86" rx="9" className="diagram-node-ok" />
            <text x="586" y="100" textAnchor="middle" fontSize="13.5" fontWeight="600" className="diagram-text">Unified</text>
            <text x="586" y="121" textAnchor="middle" fontSize="11" className="diagram-mono">output</text>

            <line x1="156" y1="105" x2="190" y2="105" className="diagram-line" markerEnd={m} />
            <path d="M 342 82 L 360 82 L 360 65 L 378 65" className="diagram-line-accent" markerEnd={ma} />
            <path d="M 342 128 L 360 128 L 360 145 L 378 145" className="diagram-line-accent" markerEnd={ma} />
            <path d="M 512 65 L 528 65 L 528 92 L 540 92" className="diagram-line" markerEnd={m} />
            <path d="M 512 145 L 528 145 L 528 118 L 540 118" className="diagram-line" markerEnd={m} />
          </svg>
        );

      case "smart-department":
        return (
          <svg
            viewBox="0 0 640 210"
            className={heightClass}
            role="img"
            aria-label="Smart_Department architecture: Students, faculty, and admins use a React client backed by Express and Prisma to coordinate routines, assessments, resources, and results."
          >
            <ArrowDefs uid={uid} />
            <rect x="12" y="38" width="142" height="134" rx="9" className="diagram-node" />
            <text x="83" y="75" textAnchor="middle" fontSize="14" fontWeight="600" className="diagram-text">JU CSE Portal</text>
            <text x="83" y="100" textAnchor="middle" fontSize="11" className="diagram-mono">React + Vite UI</text>
            <text x="83" y="121" textAnchor="middle" fontSize="11" className="diagram-mono">Students · Faculty</text>
            <text x="83" y="142" textAnchor="middle" fontSize="11" className="diagram-mono">Coordinators</text>

            <rect x="188" y="48" width="150" height="114" rx="9" className="diagram-node-accent" />
            <text x="263" y="86" textAnchor="middle" fontSize="14" fontWeight="600" className="diagram-text">Express + Prisma</text>
            <text x="263" y="111" textAnchor="middle" fontSize="11" className="diagram-mono">role workflows</text>
            <text x="263" y="131" textAnchor="middle" fontSize="11" className="diagram-mono">TypeScript API</text>

            <rect x="374" y="34" width="128" height="62" rx="9" className="diagram-node" />
            <text x="438" y="61" textAnchor="middle" fontSize="13.5" fontWeight="600" className="diagram-text">Schedules</text>
            <text x="438" y="81" textAnchor="middle" fontSize="11" className="diagram-mono">reschedules</text>

            <rect x="374" y="114" width="128" height="62" rx="9" className="diagram-node" />
            <text x="438" y="141" textAnchor="middle" fontSize="13.5" fontWeight="600" className="diagram-text">Assessments</text>
            <text x="438" y="161" textAnchor="middle" fontSize="11" className="diagram-mono">marks &amp; files</text>

            <rect x="530" y="62" width="100" height="86" rx="9" className="diagram-node-ok" />
            <text x="580" y="100" textAnchor="middle" fontSize="13.5" fontWeight="600" className="diagram-text">Shared</text>
            <text x="580" y="121" textAnchor="middle" fontSize="11" className="diagram-mono">Database</text>

            <line x1="154" y1="105" x2="186" y2="105" className="diagram-line" markerEnd={m} />
            <path d="M 338 82 L 356 82 L 356 65 L 372 65" className="diagram-line-accent" markerEnd={ma} />
            <path d="M 338 128 L 356 128 L 356 145 L 372 145" className="diagram-line-accent" markerEnd={ma} />
            <path d="M 502 65 L 516 65 L 516 92 L 528 92" className="diagram-line" markerEnd={m} />
            <path d="M 502 145 L 516 145 L 516 118 L 528 118" className="diagram-line" markerEnd={m} />
          </svg>
        );
    }
  };

  return (
    <div
      className={`w-full rounded-lg border border-[var(--rule)]/80 bg-[var(--surface-subtle)]/70 ${
        compact ? "p-1.5 sm:p-2" : "p-2 sm:p-3"
      }`}
    >
      {renderContent()}
    </div>
  );
}
