export function Mascot({ size = 160 }: { size?: number }) {
return (
<div className="flex items-center justify-center" style={{ width: size, height: size }}>
<div className="w-full h-full rounded-md border-dashed border-2 border-slate-200 flex items-center justify-center">
<div className="text-center text-sm text-slate-500">Mascot<br/>(SVG/PNG here)</div>
</div>
</div>
);
}