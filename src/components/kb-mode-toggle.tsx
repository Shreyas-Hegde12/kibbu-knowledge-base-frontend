export function FloatingToggle({ mode, setMode }: { mode: 'chat' | 'graph'; setMode: (m: 'chat' | 'graph') => void }) {
return (
<button
onClick={() => setMode(mode === 'chat' ? 'graph' : 'chat')}
className="fixed right-6 bottom-6 z-50 p-3 rounded-full shadow-lg bg-white border"
title="Toggle chat/graph"
>
{mode === 'chat' ? 'Graph' : 'Chat'}
</button>
);
}