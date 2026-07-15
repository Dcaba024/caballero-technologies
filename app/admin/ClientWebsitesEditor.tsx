'use client';

import { useState, useTransition } from 'react';
import { updateClientWebsites } from './actions';
import { WEBSITE_STATUS_OPTIONS, isActiveStatus, normalizeWebsiteUrl, type ClientWebsite } from '../lib/clientWebsites';

export default function ClientWebsitesEditor({
  userId,
  initialWebsites,
}: {
  userId: string;
  initialWebsites: ClientWebsite[];
}) {
  const [rows, setRows] = useState<ClientWebsite[]>(
    initialWebsites.length > 0 ? initialWebsites : [{ name: '', url: '', status: '' }]
  );
  const [isPending, startTransition] = useTransition();
  const [saved, setSaved] = useState(false);

  function updateRow(index: number, field: keyof ClientWebsite, value: string) {
    setSaved(false);
    setRows((prev) => prev.map((row, i) => (i === index ? { ...row, [field]: value } : row)));
  }

  function addRow() {
    setSaved(false);
    setRows((prev) => [...prev, { name: '', url: '', status: '' }]);
  }

  function removeRow(index: number) {
    setSaved(false);
    setRows((prev) => prev.filter((_, i) => i !== index));
  }

  function handleSave() {
    startTransition(async () => {
      await updateClientWebsites(userId, rows);
      setSaved(true);
    });
  }

  return (
    <div className="mt-4 flex flex-col gap-3">
      {rows.map((row, index) => (
        <div key={index} className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_1.5fr_0.7fr_auto]">
          <input
            type="text"
            placeholder="Name"
            value={row.name}
            onChange={(e) => updateRow(index, 'name', e.target.value)}
            className="rounded-lg border border-white/15 bg-[#02050d] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-sky-300/50 focus:outline-none"
          />
          <input
            type="text"
            placeholder="example.com"
            value={row.url}
            onChange={(e) => updateRow(index, 'url', e.target.value)}
            onBlur={(e) => updateRow(index, 'url', normalizeWebsiteUrl(e.target.value))}
            className="rounded-lg border border-white/15 bg-[#02050d] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-sky-300/50 focus:outline-none"
          />
          <select
            value={row.status ?? ''}
            onChange={(e) => updateRow(index, 'status', e.target.value)}
            className={`rounded-lg border bg-[#02050d] px-3 py-2 text-sm focus:outline-none ${
              isActiveStatus(row.status)
                ? 'border-emerald-400/40 text-emerald-300 focus:border-emerald-400/60'
                : 'border-white/15 text-white focus:border-sky-300/50'
            }`}
          >
            <option value="">No status</option>
            {WEBSITE_STATUS_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => removeRow(index)}
            className="rounded-lg border border-white/15 px-3 py-2 text-sm text-slate-400 transition hover:border-red-400/40 hover:text-red-300"
            aria-label="Remove website"
          >
            ✕
          </button>
        </div>
      ))}

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={addRow}
          className="rounded-lg border border-white/15 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-slate-300 transition hover:border-sky-300/40 hover:text-sky-200"
        >
          + Add website
        </button>
        <button
          type="button"
          onClick={handleSave}
          disabled={isPending}
          className="rounded-lg border border-sky-200/40 bg-sky-300 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-slate-950 transition-all duration-200 ease-snap hover:-translate-y-0.5 hover:bg-white hover:shadow-glow disabled:pointer-events-none disabled:opacity-60"
        >
          {isPending ? 'Saving…' : 'Save'}
        </button>
        {saved && !isPending && <span className="font-mono text-xs text-sky-200">Saved</span>}
      </div>
    </div>
  );
}
