export function SourceHeader({ sources }: { sources: string[] }) {
return (
<div className="w-full p-3 border rounded-md flex items-center justify-between">
<div>
<div className="text-sm font-semibold">Using sources</div>
<div className="text-xs text-slate-600">{sources.join(' • ') || 'No sources selected'}</div>
</div>


<div className="text-sm">Updated • just now</div>
</div>
);
}