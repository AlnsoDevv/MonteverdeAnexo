"use client";

import { useState } from "react";
import { Check, Copy, Mail } from "lucide-react";
import { BankInstitutionIcon } from "@/components/BrandIcons";
import type { BankAccountInfo } from "@/lib/content/types";

interface BankAccountCardProps {
  bankAccount: BankAccountInfo;
}

export function BankAccountCard({ bankAccount }: BankAccountCardProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyText = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2200);
    } catch {
      // Fallback silencioso si el navegador restringe clipboard sin HTTPS
    }
  };

  const fullSummary = [
    `Titular: ${bankAccount.holder}`,
    `RUT: ${bankAccount.rut}`,
    `Banco: ${bankAccount.bank}`,
    `Tipo de cuenta: ${bankAccount.accountType}`,
    `Número de cuenta: ${bankAccount.accountNumber}`,
    `Enviar comprobante a: ${bankAccount.receiptEmail}`,
    `Asunto: ${bankAccount.receiptSubject}`,
  ].join("\n");

  return (
    <div className="rounded-md border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-5">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-md bg-gradient-to-br from-brand-50 to-amber-50/70 ring-1 ring-brand-200/70">
            <BankInstitutionIcon className="h-7 w-7" />
          </div>
          <div>
            <h3 className="font-display text-lg font-bold text-slate-950">
              Cuenta Institucional · Regularización de Mensualidades
            </h3>
            <p className="text-sm text-slate-600">
              Transferencia electrónica para regularización de saldos de años anteriores (desde 2026 el colegio es gratuito)
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => copyText("all", fullSummary)}
          className="inline-flex items-center gap-2 rounded-full bg-brand-700 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-800 transition-colors"
        >
          {copiedKey === "all" ? (
            <>
              <Check className="h-4 w-4" aria-hidden="true" />
              <span>¡Datos copiados!</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" aria-hidden="true" />
              <span>Copiar todos los datos</span>
            </>
          )}
        </button>
      </div>

      <dl className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="rounded-md bg-surface-50 p-3.5">
          <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Titular
          </dt>
          <dd className="mt-1 text-sm font-semibold text-slate-900">
            {bankAccount.holder}
          </dd>
        </div>

        <div className="rounded-md bg-surface-50 p-3.5 flex items-center justify-between gap-2">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              RUT
            </dt>
            <dd className="mt-1 font-mono text-sm font-semibold text-slate-900">
              {bankAccount.rut}
            </dd>
          </div>
          <button
            type="button"
            onClick={() => copyText("rut", bankAccount.rut)}
            aria-label="Copiar RUT"
            className="rounded border border-slate-200 bg-white p-1.5 text-slate-600 hover:text-brand-700"
          >
            {copiedKey === "rut" ? (
              <Check className="h-4 w-4 text-emerald-600" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
          </button>
        </div>

        <div className="rounded-md bg-surface-50 p-3.5">
          <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Banco y Tipo de Cuenta
          </dt>
          <dd className="mt-1 text-sm font-semibold text-slate-900">
            {bankAccount.bank} · {bankAccount.accountType}
          </dd>
        </div>

        <div className="rounded-md bg-surface-50 p-3.5 flex items-center justify-between gap-2">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              N° de Cuenta
            </dt>
            <dd className="mt-1 font-mono text-sm font-semibold text-slate-900">
              {bankAccount.accountNumber}
            </dd>
          </div>
          <button
            type="button"
            onClick={() => copyText("account", bankAccount.accountNumber)}
            aria-label="Copiar número de cuenta"
            className="rounded border border-slate-200 bg-white p-1.5 text-slate-600 hover:text-brand-700"
          >
            {copiedKey === "account" ? (
              <Check className="h-4 w-4 text-emerald-600" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
          </button>
        </div>
      </dl>

      <div className="mt-5 rounded-md border border-amber-200 bg-amber-50/70 p-4 text-sm text-amber-950">
        <p className="flex items-center gap-2 font-semibold">
          <Mail className="h-4 w-4 text-amber-800 shrink-0" aria-hidden="true" />
          <span>Envío de comprobante obligatorio</span>
        </p>
        <p className="mt-1 text-xs leading-relaxed text-amber-900">
          Enviar copia del comprobante a{" "}
          <a
            href={`mailto:${bankAccount.receiptEmail}?subject=Comprobante%20Mensualidad`}
            className="font-semibold underline hover:text-brand-800"
          >
            {bankAccount.receiptEmail}
          </a>{" "}
          indicando en el asunto: <strong>{bankAccount.receiptSubject}</strong>.
        </p>
      </div>
    </div>
  );
}
