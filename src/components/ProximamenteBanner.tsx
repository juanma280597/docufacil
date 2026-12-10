import { FileSpreadsheet, PenTool } from "lucide-react";

export default function ProximamenteBanner() {
  return (
    <section className="mx-auto mt-10 max-w-7xl px-4 sm:px-6">
      <div className="rounded-2xl border border-slate-200 bg-gradient-to-r from-slate-900 to-slate-800 p-6 text-white shadow-sm sm:p-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-teal-500/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-teal-300">
              Más adelante en DocuFácil
            </span>
            <h2 className="mt-2 text-xl font-bold sm:text-2xl">
              Plantillas editables en Word (.docx)
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Los generadores en PDF siguen siendo gratis. Más adelante queremos
              ofrecer archivos .docx para que ajustes el texto en tu computadora.
              Los documentos de este sitio son formatos informativos de uso cotidiano.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2 rounded-xl bg-white/10 px-4 py-3 text-sm font-medium">
              <FileSpreadsheet className="h-4 w-4 text-teal-300" />
              Plantillas .DOCX
            </div>
            <div className="flex items-center gap-2 rounded-xl bg-white/10 px-4 py-3 text-sm font-medium">
              <PenTool className="h-4 w-4 text-teal-300" />
              Texto editable
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
