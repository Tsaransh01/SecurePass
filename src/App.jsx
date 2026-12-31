
import { useState, useRef } from "react";
import {
  Copy,
  Check,
  RefreshCw,
  Trash2,
  ShieldCheck,
  LockKeyhole,
  Eye,
  EyeOff,
  History,
  Sparkles,
  Zap,
  ClipboardCopy,
} from "lucide-react";

export default function App() {
  const [password, setPassword] = useState("");
  const [length, setLength] = useState(16);
  const [numbers, setNumbers] = useState(true);
  const [specialCharsEnabled, setSpecialCharsEnabled] = useState(true);
  const [showPassword, setShowPassword] = useState(true);
  const [passwordHistory, setPasswordHistory] = useState([]);
  const [copied, setCopied] = useState("");
  const passwordRef = useRef(null);

  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
  const digits = "0123456789";
  const specialChars = "!@#$%^&*()-_=+[]{}|;:',.<>/?`~";

  // Generate a password using the browser's secure random generator.
  function generateRandomPassword() {
    let pool = chars;

    if (numbers) pool += digits;
    if (specialCharsEnabled) pool += specialChars;

    const randomValues = new Uint32Array(length);
    crypto.getRandomValues(randomValues);

    let newPassword = "";

    for (let i = 0; i < length; i++) {
      newPassword += pool[randomValues[i] % pool.length];
    }

    setPassword(newPassword);
    setCopied("");
    return newPassword;
  }

  function handleGenerate() {
    generateRandomPassword();
  }

  async function handleCopy(text, id = "main") {
    if (!text) return;

    try {
      await navigator.clipboard.writeText(text);
      setCopied(id);

      setTimeout(() => {
        setCopied(current => current === id ? "" : current);
      }, 2000);
    } catch (error) {
      console.error("Copy failed:", error);
    }
  }

  function handleSave() {
    if (!password || passwordHistory.includes(password)) return;

    setPasswordHistory(prev => [password, ...prev]);
  }

  function handleClear() {
    setPassword("");
    setCopied("");
  }

  function getStrength() {
    let score = 0;

    if (length >= 8) score++;
    if (length >= 12) score++;
    if (length >= 16) score++;
    if (numbers) score++;
    if (specialCharsEnabled) score++;

    if (score <= 2) return { label: "Weak", width: "30%", color: "bg-red-500" };
    if (score <= 3) return { label: "Medium", width: "60%", color: "bg-yellow-500" };
    if (score === 4) return { label: "Strong", width: "80%", color: "bg-green-500" };

    return { label: "Very Strong", width: "100%", color: "bg-emerald-400" };
  }

  const strength = getStrength();

  return (
    <main className="min-h-screen bg-[#080b14] text-white px-4 py-10 sm:px-8">

      {/* Background decoration */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-violet-600/15 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-3xl">

        {/* Header */}
        <header className="mb-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-violet-600 p-3 shadow-lg shadow-violet-600/20">
              <LockKeyhole size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight sm:text-2xl">
                SecurePass
              </h1>
              <p className="text-xs text-slate-400">
                Password Generator
              </p>
            </div>
          </div>

          <div className="hidden items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-400 sm:flex">
            <ShieldCheck size={15} />
            Secure generation
          </div>
        </header>

        {/* Main generator card */}
        <section className="rounded-3xl border border-white/10 bg-[#111827]/90 p-5 shadow-2xl shadow-black/20 sm:p-8">

          <div className="mb-7">
            <div className="mb-2 flex items-center gap-2 text-violet-400">
              <Sparkles size={18} />
              <span className="text-xs font-semibold uppercase tracking-[0.2em]">
                Password generator
              </span>
            </div>

            <h2 className="text-2xl font-bold sm:text-3xl">
              Create a strong password
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Customize your password and keep your accounts safer.
            </p>
          </div>

          {/* Password display */}
          <div className="mb-7">
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Generated password
            </label>

            <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#080b14] p-2">
              <input
                ref={passwordRef}
                type={showPassword ? "text" : "password"}
                value={password}
                readOnly
                placeholder="Click Generate to create a password"
                className="min-w-0 flex-1 bg-transparent px-2 py-3 font-mono text-sm tracking-wider text-violet-300 outline-none sm:text-base"
              />

              <button
                onClick={() => setShowPassword(prev => !prev)}
                title={showPassword ? "Hide password" : "Show password"}
                className="rounded-lg p-2 text-slate-400 transition hover:bg-white/10 hover:text-white"
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>

              <button
                onClick={() => handleCopy(password)}
                disabled={!password}
                title="Copy password"
                className="rounded-lg bg-violet-600 p-3 text-white transition hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {copied === "main" ? <Check size={19} /> : <Copy size={19} />}
              </button>
            </div>

            {copied === "main" && (
              <p className="mt-2 text-xs text-emerald-400">
                Password copied successfully!
              </p>
            )}
          </div>

          {/* Strength indicator */}
          <div className="mb-8 rounded-xl border border-white/5 bg-white/3 p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm text-slate-400">
                Password strength
              </span>
              <span className="text-sm font-semibold text-emerald-400">
                {password ? strength.label : "Not generated"}
              </span>
            </div>

            <div className="h-2 overflow-hidden rounded-full bg-slate-700">
              <div
                className={`h-full rounded-full transition-all duration-300 ${password ? strength.color : "bg-transparent"}`}
                style={{ width: password ? strength.width : "0%" }}
              />
            </div>
          </div>

          {/* Length slider */}
          <div className="mb-7">
            <div className="mb-4 flex items-center justify-between">
              <label className="text-sm font-semibold">
                Password length
              </label>
              <span className="rounded-lg border border-violet-500/30 bg-violet-500/10 px-3 py-1 font-mono text-sm font-bold text-violet-300">
                {length}
              </span>
            </div>

            <input
              type="range"
              min="4"
              max="32"
              value={length}
              onChange={e => setLength(Number(e.target.value))}
              className="w-full cursor-pointer accent-violet-500"
            />

            <div className="mt-2 flex justify-between text-xs text-slate-500">
              <span>4 characters</span>
              <span>32 characters</span>
            </div>
          </div>

          {/* Options */}
          <div className="mb-8 space-y-3">
            <p className="mb-3 text-sm font-semibold">Character options</p>

            <label className="flex cursor-pointer items-center justify-between rounded-xl border border-white/5 bg-white/3 p-4 transition hover:border-violet-500/30">
              <div>
                <p className="text-sm font-medium">Include numbers</p>
                <p className="mt-1 text-xs text-slate-500">
                  Add digits 0–9
                </p>
              </div>
              <input
                type="checkbox"
                checked={numbers}
                onChange={e => setNumbers(e.target.checked)}
                className="h-5 w-5 cursor-pointer accent-violet-500"
              />
            </label>

            <label className="flex cursor-pointer items-center justify-between rounded-xl border border-white/5 bg-white/3 p-4 transition hover:border-violet-500/30">
              <div>
                <p className="text-sm font-medium">Special characters</p>
                <p className="mt-1 text-xs text-slate-500">
                  Add symbols like @, #, $, %
                </p>
              </div>
              <input
                type="checkbox"
                checked={specialCharsEnabled}
                onChange={e => setSpecialCharsEnabled(e.target.checked)}
                className="h-5 w-5 cursor-pointer accent-violet-500"
              />
            </label>
          </div>

          {/* Main actions */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              onClick={handleGenerate}
              className="flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3.5 text-sm font-semibold shadow-lg shadow-violet-600/20 transition hover:-translate-y-0.5 hover:bg-violet-500 active:translate-y-0"
            >
              <RefreshCw size={18} />
              Generate Password
            </button>

            <button
              onClick={handleSave}
              disabled={!password || passwordHistory.includes(password)}
              className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-3.5 text-sm font-semibold transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <History size={18} />
              Save to History
            </button>
          </div>

          <button
            onClick={handleClear}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm text-slate-400 transition hover:bg-red-500/10 hover:text-red-400"
          >
            <Trash2 size={16} />
            Clear current password
          </button>
        </section>

        {/* Password history */}
        <section className="mt-7 rounded-3xl border border-white/10 bg-[#111827]/90 p-5 sm:p-7">

          <div className="mb-5 flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <History size={19} className="text-violet-400" />
                <h2 className="text-lg font-bold">Password history</h2>
              </div>
              <p className="mt-1 text-xs text-slate-500">
                {passwordHistory.length} saved passwords
              </p>
            </div>

            {passwordHistory.length > 0 && (
              <button
                onClick={() => setPasswordHistory([])}
                className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs text-red-400 transition hover:bg-red-500/10"
              >
                <Trash2 size={14} />
                Clear all
              </button>
            )}
          </div>

          {passwordHistory.length === 0 ? (
            <div className="rounded-xl border border-dashed border-white/10 py-10 text-center">
              <ClipboardCopy size={30} className="mx-auto mb-3 text-slate-600" />
              <p className="text-sm font-medium text-slate-400">
                No saved passwords yet
              </p>
              <p className="mt-1 text-xs text-slate-600">
                Generate a password and save it to see it here.
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {passwordHistory.map((pass, index) => (
                <div
                  key={pass}
                  className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/3 p-3 transition hover:border-violet-500/20"
                >
                  <span className="text-xs text-slate-500">
                    {index + 1}.
                  </span>

                  <span className="min-w-0 flex-1 truncate font-mono text-sm text-slate-300">
                    {pass}
                  </span>

                  <button
                    onClick={() => handleCopy(pass, pass)}
                    title="Copy saved password"
                    className="rounded-lg p-2 text-slate-400 transition hover:bg-violet-500/10 hover:text-violet-400"
                  >
                    {copied === pass ? <Check size={17} /> : <Copy size={17} />}
                  </button>

                  <button
                    onClick={() => {
                      setPassword(pass);
                      setCopied("");
                    }}
                    title="Use this password"
                    className="rounded-lg p-2 text-slate-400 transition hover:bg-white/10 hover:text-white"
                  >
                    <Zap size={17} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Footer */}
        <footer className="mt-8 text-center text-xs text-slate-600">
          <ShieldCheck size={14} className="mr-1 inline" />
          Secure random generation using the browser Crypto API.
        </footer>

      </div>
    </main>
  );
}
