import React, { useState, useEffect, useRef } from 'react';

export function FileUpload({ onFiles }: { onFiles: (files: FileList) => void }) {
const fileRef = useRef<HTMLInputElement | null>(null);
return (
<div className="p-4 border rounded-md w-full">
<label className="block text-sm font-medium mb-2">Upload files</label>
<div className="flex gap-3 items-center">
<input
ref={fileRef}
type="file"
multiple
className="hidden"
onChange={(e) => e.target.files && onFiles(e.target.files)}
/>
<button className="px-3 py-2 border rounded" onClick={() => fileRef.current?.click()}>Choose files</button>
<div className="text-sm text-slate-500">or drag & drop (not implemented)</div>
</div>
</div>
);
}

export function AddSources({ onAdd }: { onAdd?: (source: { type: string; value: string }) => void }) {
const [url, setUrl] = useState('');
const [type, setType] = useState('website');


return (
<div className="p-4 border rounded-md w-full space-y-3">
<div className="flex items-center justify-between">
<h3 className="text-sm font-semibold">Add source</h3>
<div className="text-xs text-slate-500">Supported: website, youtube, drive</div>
</div>


<div className="flex gap-2">
<select value={type} onChange={(e) => setType(e.target.value)} className="px-2 py-2 border rounded w-36">
<option value="website">Website</option>
<option value="youtube">YouTube</option>
<option value="drive">Drive</option>
</select>
<input
value={url}
onChange={(e) => setUrl(e.target.value)}
placeholder="Paste URL or ID"
className="flex-1 px-3 py-2 border rounded"
/>
<button
className="px-3 py-2 bg-slate-900 text-white rounded"
onClick={() => {
if (!url) return alert('enter url');
onAdd && onAdd({ type, value: url });
setUrl('');
}}
>
Add
</button>
</div>


<FileUpload onFiles={(files) => { /* hook into your upload pipeline */ console.log('files', files); }} />
</div>
);
}