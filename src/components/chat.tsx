import React, { useState, useEffect, useRef } from 'react';

export function Chat({ sessionId }: { sessionId?: string }) {
// client component
const [messages, setMessages] = useState<Array<{ id: string; from: 'user'|'ai'; text: string }>>([
{ id: 'm1', from: 'ai', text: 'Hello — this chat uses the selected KB sources.' },
]);
const [input, setInput] = useState('');
const listRef = useRef<HTMLDivElement | null>(null);


function send() {
if (!input.trim()) return;
const u = { id: `u${Date.now()}`, from: 'user' as const, text: input };
setMessages((s) => [...s, u]);
setInput('');


// fake AI reply placeholder — replace with real API call
setTimeout(() => {
setMessages((s) => [...s, { id: `a${Date.now()}`, from: 'ai', text: `Reply to: ${u.text.slice(0, 80)}` }]);
}, 500);
}


useEffect(() => { listRef.current?.scrollTo({ top: listRef.current.scrollHeight }); }, [messages]);


return (
<div className="flex flex-col h-full">
<div ref={listRef} className="flex-1 overflow-auto p-4 space-y-3">
{messages.map((m) => (
<div key={m.id} className={`max-w-[80%] p-3 rounded ${m.from === 'user' ? 'bg-slate-100 ml-auto' : 'bg-white'}`}>
<div className="text-sm">{m.text}</div>
</div>
))}
</div>


<div className="p-3 border-t flex gap-2 items-center">
<input
value={input}
onChange={(e) => setInput(e.target.value)}
onKeyDown={(e) => { if (e.key === 'Enter') send(); }}
placeholder="Ask AI..."
className="flex-1 px-3 py-2 border rounded"
/>
<button onClick={send} className="px-4 py-2 rounded bg-slate-900 text-white">Send</button>
</div>
</div>
);
}