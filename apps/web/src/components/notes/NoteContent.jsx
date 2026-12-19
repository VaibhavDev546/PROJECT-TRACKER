// Plain text with ``` fenced blocks shown as code. No HTML is ever injected.
export default function NoteContent({ content }) {
  return content.split('```').map((part, i) => (i % 2
    ? <pre key={i} className="my-2 overflow-x-auto rounded-lg bg-slate-900 p-3 text-xs text-slate-100"><code>{part.replace(/^[\w-]*\n/, '')}</code></pre>
    : <p key={i} className="whitespace-pre-wrap break-words text-sm leading-relaxed">{part}</p>));
}
