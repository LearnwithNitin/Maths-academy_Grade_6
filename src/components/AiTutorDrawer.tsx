import { useEffect, useRef, useState } from 'react';
import { AlertCircle, Loader2, Send, ShieldCheck, Sparkles, Trash2, X } from 'lucide-react';
import { BRAND_LOGO_URL } from '../utils/assetPaths';

export interface TutorContextPayload {
  chapterId?: string;
  chapterTitle: string;
  sectionTitle?: string;
  activeProblem?: string;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

interface AiTutorDrawerProps {
  open: boolean;
  onClose: () => void;
  context: TutorContextPayload;
  aiAvailable: boolean;
}

const STARTER_PROMPTS_BY_CHAPTER: Record<string, string[]> = {
  'ch-01': [
    'Why do consecutive odd numbers always add up to a square number?',
    'How do I find the 7th triangular number without drawing every dot?',
    'Explain the Virahanka sequence with a simple example.',
    'Why does a row of connected matchstick squares follow the rule 3n + 1?',
  ],
  'ch-02': [
    'What is the difference between a line segment, a ray, and a line?',
    'How do I tell an obtuse angle from a reflex angle?',
    'Why does each hour mark on a clock equal 30 degrees?',
    'Which protractor scale should I read when an angle opens to the left?',
  ],
  'ch-03': [
    'Why does Kaprekar’s routine on 4-digit numbers always reach 6174?',
    'How do I spot a supercell quickly in a number grid?',
    'What makes a number a palindrome, and how do I build one?',
    'Why does adding two odd numbers always give an even number?',
  ],
  'ch-04': [
    'How do 5-stroke tally marks make counting large surveys faster?',
    'How do I choose a good vertical axis scale for a bar graph?',
    'What does half a symbol mean in a pictograph?',
    'Why must every bar in a bar graph have the same width and spacing?',
  ],
  'ch-05': [
    'Why is 1 neither a prime number nor a composite number?',
    'How does the Sieve of Eratosthenes find all primes up to 100?',
    'Why does the divisibility rule for 3 and 9 use the sum of digits?',
    'When are two composite numbers still co-prime?',
  ],
  'ch-06': [
    'Why can two shapes have the exact same perimeter but different areas?',
    'How does cutting a rectangle along its diagonal prove triangle area?',
    'If I know a square’s perimeter, how do I find its area?',
    'What is the difference between cm and sq cm?',
  ],
  'ch-07': [
    'How does Brahmagupta’s method add two unlike fractions?',
    'How do I convert an improper fraction into a mixed fraction?',
    'Why are 2/3 and 8/12 located at the exact same point on the number line?',
    'How can I compare 5/6 and 7/9 without guessing?',
  ],
  'ch-08': [
    'Why must my compass radius be greater than half of AB to find equidistant points?',
    'How are the diagonals of a square different from a non-square rectangle?',
    'Why does stepping radius r around a circle of radius r make exactly 6 petals?',
    'Is a tilted square still a square?',
  ],
  'ch-09': [
    'Why is the diagonal of a non-square rectangle NOT a line of symmetry?',
    'How do I calculate the order of rotational symmetry from the smallest angle?',
    'Can a shape have rotational symmetry without any line of symmetry?',
    'How many lines of symmetry does a regular hexagon have?',
  ],
  'ch-10': [
    'Why is -3 greater than -8 on the number line?',
    'How do zero-pair tokens explain (+4) + (-7)?',
    'Why does subtracting a negative number like (-5) - (-8) move upward?',
    'How does an elevator model help when adding across zero?',
  ],
};

export function AiTutorDrawer({ open, onClose, context, aiAvailable }: AiTutorDrawerProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [streaming, setStreaming] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const starterPrompts =
    (context.chapterId && STARTER_PROMPTS_BY_CHAPTER[context.chapterId]) ||
    STARTER_PROMPTS_BY_CHAPTER['ch-01'];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, streaming]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || streaming || !aiAvailable) return;

    setErrorMessage(null);
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };
    const modelMsgId = `m-${Date.now() + 1}`;
    const historySnapshot = messages.slice(-8).map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, userMsg, { id: modelMsgId, role: 'model', text: '' }]);
    setInput('');
    setStreaming(true);

    try {
      const response = await fetch('/api/ai/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: historySnapshot,
          chapterTitle: context.chapterTitle,
          sectionTitle: context.sectionTitle,
          activeProblem: context.activeProblem,
        }),
      });

      if (!response.ok) {
        const errData = (await response.json().catch(() => ({}))) as { error?: string };
        throw new Error(errData.error || 'Unable to reach Nitin AI Tutor right now.');
      }

      const reader = response.body?.getReader();
      if (!reader) {
        throw new Error('Streaming response unavailable.');
      }

      const decoder = new TextDecoder();
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        const lines = buffer.split('\n');
        buffer = lines.pop() ?? '';

        for (const line of lines) {
          if (!line.startsWith('data: ')) continue;
          const jsonStr = line.slice(6).trim();
          if (!jsonStr) continue;
          try {
            const payload = JSON.parse(jsonStr) as {
              delta?: string;
              done?: boolean;
              error?: string;
            };
            if (payload.error) {
              throw new Error(payload.error);
            }
            if (payload.delta) {
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === modelMsgId ? { ...m, text: m.text + payload.delta } : m
                )
              );
            }
          } catch (parseErr) {
            if (parseErr instanceof Error && parseErr.message) {
              throw parseErr;
            }
          }
        }
      }
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : 'Unable to reach Nitin AI Tutor right now.';
      setErrorMessage(msg);
      setMessages((prev) =>
        prev.filter((m) => !(m.id === modelMsgId && m.text.trim().length === 0))
      );
    } finally {
      setStreaming(false);
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-navy-950/35 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label="Nitin AI Socratic Maths Tutor"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      <div className="relative z-10 w-full max-w-md bg-white h-full shadow-2xl border-l border-slate-200 flex flex-col">
        {/* Header */}
        <div className="px-5 py-4 bg-navy-900 text-white flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={BRAND_LOGO_URL}
              alt="LearnwithNitin emblem"
              className="w-9 h-9 rounded-full object-cover bg-white ring-1 ring-white/25 shrink-0"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <h2 className="font-display text-base font-bold truncate">Nitin AI Tutor</h2>
                <Sparkles className="w-3.5 h-3.5 text-gold-400 shrink-0" />
              </div>
              <p className="text-xs text-slate-300 truncate mt-0.5">
                {context.sectionTitle || context.chapterTitle}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            {messages.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setMessages([]);
                  setErrorMessage(null);
                }}
                aria-label="Clear conversation"
                title="Clear conversation"
                className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-navy-800 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close AI Tutor"
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-navy-800 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Mathematical Honesty Notice */}
        <div className="px-5 py-2.5 bg-gold-50 border-b border-gold-500/25 text-[11px] text-navy-900 leading-snug">
          <span className="font-semibold">AI Tutor Guidance:</span> Designed to coach you step by
          step. Always verify calculations against your lesson formulas and verified quiz solutions.
        </div>

        {/* Context Banner */}
        {context.activeProblem && (
          <div className="px-5 py-2.5 bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
            <span className="font-semibold text-navy-900">Active context: </span>
            <span className="line-clamp-2">{context.activeProblem}</span>
          </div>
        )}

        {/* Messages Feed */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto px-5 py-5 space-y-4">
          {!aiAvailable ? (
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3">
              <div className="flex items-center gap-2 text-navy-900">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <p className="font-display text-sm font-bold">Static Self-Study Mode Active</p>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                This copy of the Maths Academy is running without a live AI server
                (for example, on a shared static link). All Concept Lessons, Interactive Maths
                Labs, Verified Hints, and Verified Quizzes work completely in your browser!
              </p>
              <p className="text-xs text-slate-500 leading-relaxed">
                Tip: Open any quiz question and click <span className="font-semibold text-navy-900">Show Verified Hint</span> or review the step-by-step verified solution after checking your answer.
              </p>
            </div>
          ) : messages.length === 0 ? (
            <div className="space-y-4">
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm text-slate-700 leading-relaxed">
                Ask any doubt about{' '}
                <span className="font-semibold text-navy-900">{context.chapterTitle}</span>.
                I will guide you one step at a time instead of just handing out the final answer.
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-slate-500">Suggested Questions</p>
                {starterPrompts.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => sendMessage(q)}
                    className="w-full text-left px-3.5 py-2.5 text-xs font-medium text-navy-900 bg-white border border-slate-200 hover:border-navy-900 rounded-xl transition-colors cursor-pointer"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <span className="text-[11px] text-slate-400 mb-1 px-1">
                  {msg.role === 'user' ? 'You' : 'AI Tutor Guidance'}
                </span>
                <div
                  className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                    msg.role === 'user'
                      ? 'bg-navy-900 text-white'
                      : 'bg-slate-50 border border-slate-200 text-slate-800'
                  }`}
                >
                  {msg.text || (
                    <span className="inline-flex items-center gap-1.5 text-slate-500 text-xs">
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Thinking step by step...</span>
                    </span>
                  )}
                </div>
              </div>
            ))
          )}

          {errorMessage && (
            <div className="bg-rose-50 border border-rose-200 rounded-xl p-3.5 text-xs text-rose-900 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <p className="leading-relaxed">{errorMessage}</p>
            </div>
          )}
        </div>

        {/* Input Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(input);
          }}
          className="p-4 border-t border-slate-200 bg-white flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={500}
            disabled={!aiAvailable}
            placeholder={
              aiAvailable
                ? 'Ask a Grade 6 maths question...'
                : 'AI Tutor requires the live server backend'
            }
            aria-label="Ask a Grade 6 maths question"
            className="flex-1 px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl text-navy-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-navy-900 disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={!aiAvailable || streaming || input.trim().length === 0}
            aria-label="Send message"
            className="p-2.5 rounded-xl bg-navy-900 text-white hover:bg-navy-800 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
          >
            {streaming ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Send className="w-4 h-4 text-gold-400" />
            )}
          </button>
        </form>
        {aiAvailable && (
          <p className="px-4 pb-3 -mt-1 bg-white text-[11px] leading-snug text-slate-500">
            Your questions are sent to Google's Gemini AI to write the replies. Please don't type
            your name, school or other personal details. AI can make mistakes; check with your
            teacher if something looks wrong.
          </p>
        )}
      </div>
    </div>
  );
}
