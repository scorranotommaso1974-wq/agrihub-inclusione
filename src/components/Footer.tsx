import Link from "next/link";
import { ArrowUpRight, Sprout } from "lucide-react";

const PILOTA_URL =
  process.env.NEXT_PUBLIC_PILOTA_URL || "https://agrihub-pilota.vercel.app";

export function Footer() {
  return (
    <footer className="no-print mt-20 border-t border-[#ded9cc] bg-[#efece2]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2d5a47] text-white">
                <Sprout className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="font-editorial text-lg font-semibold text-[#1f2d26]">
                Agri-Hub Inclusione
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#4d5e55]">
              Polo pilota di agricoltura sociale, percorsi sensoriali e autonomie
              aperto a tutti i ragazzi e le ragazze del territorio di Taviano
              (LE). Progettato secondo i principi dell&apos;Universal Design, della
              Legge 141/2015 e della letteratura scientifica verificata.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-bold tracking-wider text-[#2d5a47] uppercase">
              Percorsi del Portale
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-[#2d3d35]">
              <li>
                <Link href="/sensoriale" className="hover:text-[#2d5a47] hover:underline">
                  La Pianta Ti Parla & Percorsi Sensoriali
                </Link>
              </li>
              <li>
                <Link href="/academy" className="hover:text-[#2d5a47] hover:underline">
                  Agri-Academy, 3D & Visore Meta Quest (AR/VR)
                </Link>
              </li>
              <li>
                <Link href="/contabilita" className="hover:text-[#2d5a47] hover:underline">
                  Laboratorio Contabilità Facilitata
                </Link>
              </li>
              <li>
                <Link href="/agropia" className="hover:text-[#2d5a47] hover:underline">
                  Progetto Agropia & Radici (Orientamento)
                </Link>
              </li>
              <li>
                <Link href="/ricerca" className="hover:text-[#2d5a47] hover:underline">
                  Ricerca Bibliografica & Evidenze Scientifiche
                </Link>
              </li>
              <li>
                <Link href="/rete" className="hover:text-[#2d5a47] hover:underline">
                  Rete Aziende Inclusive & Adesioni
                </Link>
              </li>
              <li>
                <Link href="/docenti" className="hover:text-[#2d5a47] hover:underline">
                  Area Docente / Educatore
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-bold tracking-wider text-[#2d5a47] uppercase">
              Ecosistema Agri-Hub Taviano
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4d5e55]">
              In dialogo con il Comune di Taviano, ITE De Viti De Marco
              (Casarano), Amici di Nico (Matino) e le imprese agricole del Basso
              Salento.
            </p>
            <a
              href={PILOTA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 rounded-xl border border-[#2d5a47] bg-white px-4 py-2.5 text-sm font-semibold text-[#2d5a47] hover:bg-[#2d5a47] hover:text-white"
            >
              <span>Vai al Portale Mercati & Filiera</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#d8d2c3] pt-6 text-xs text-[#4d5e55] sm:flex-row sm:items-center">
          <p>
            Agri-Hub Inclusione · Progetto Pilota Territoriale · Taviano (LE), Puglia
          </p>
          <p>
            Tutela privacy minori: nessuna diagnosi clinica viene raccolta o salvata.
          </p>
        </div>
      </div>
    </footer>
  );
}
