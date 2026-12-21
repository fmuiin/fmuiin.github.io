"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { LogOut, Pin, PinOff, Plus, Search, Trash2 } from "lucide-react";
import { notesConfigured } from "@/lib/notes-config";
import { getSupabase } from "@/lib/supabase";
import { cn } from "@/lib/utils";

interface Note {
  id: string;
  title: string;
  body: string;
  pinned: boolean;
  updated_at: string;
}
type NotePatch = Partial<Pick<Note, "title" | "body" | "pinned">>;

const COLUMNS = "id,title,body,pinned,updated_at";
const SAVE_DELAY = 700;

const inputClass =
  "w-full rounded-xl border border-border bg-card px-4 py-3 text-base text-text placeholder:text-text-muted/70 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary";
const ctaClass =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-cta px-4 font-bold text-black transition-transform hover:-translate-y-0.5 disabled:opacity-60 cursor-pointer";
const iconClass =
  "inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-xl border border-border bg-card px-3 text-sm font-semibold text-text hover:border-primary cursor-pointer";

export function NotesApp() {
  const [user, setUser] = useState<User | null | undefined>(undefined);

  useEffect(() => {
    if (!notesConfigured) return;
    const { data } = getSupabase().auth.onAuthStateChange((_event, session) =>
      setUser((prev) =>
        prev && prev.id === session?.user.id ? prev : (session?.user ?? null)
      )
    );
    return () => data.subscription.unsubscribe();
  }, []);

  if (!notesConfigured)
    return (
      <div className="rounded-3xl border border-border bg-surface p-8">
        <h1 className="mb-2 text-3xl font-extrabold">Notes</h1>
        <p className="text-text-muted">
          Fitur ini belum aktif. Langkah menghubungkannya ke Supabase ada di
          README.
        </p>
      </div>
    );
  if (user === undefined)
    return <p className="py-20 text-center text-text-muted">Memuat…</p>;
  return user ? <Workspace key={user.id} user={user} /> : <Login />;
}

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const { error } = await getSupabase().auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setBusy(false);
    if (error)
      setError(
        error.code === "invalid_credentials"
          ? "Email atau password salah."
          : "Belum bisa masuk. Periksa koneksi, lalu coba lagi."
      );
  }

  return (
    <form
      onSubmit={submit}
      className="mx-auto max-w-md rounded-3xl border border-border bg-card p-8"
      style={{ boxShadow: "var(--shadow-card)" }}
    >
      <h1 className="mb-1 text-3xl font-extrabold">Notes</h1>
      <p className="mb-6 text-text-muted">Masuk untuk membuka catatan Anda.</p>
      <label className="mb-4 block">
        <span className="mb-1 block text-sm font-semibold">Email</span>
        <input
          className={inputClass}
          type="email"
          name="email"
          autoComplete="username"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </label>
      <label className="mb-5 block">
        <span className="mb-1 block text-sm font-semibold">Password</span>
        <input
          className={inputClass}
          type="password"
          name="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </label>
      {error && (
        <p
          role="alert"
          className="mb-4 font-semibold text-red-700 dark:text-red-300"
        >
          {error}
        </p>
      )}
      <button className={cn(ctaClass, "w-full")} disabled={busy}>
        {busy ? "Sedang masuk…" : "Masuk"}
      </button>
    </form>
  );
}

function Workspace({ user }: { user: User }) {
  const [notes, setNotes] = useState<Note[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<
    "loading" | "saved" | "saving" | "error"
  >("loading");
  const [confirmDelete, setConfirmDelete] = useState(false);
  // Edits not yet stored, per note. They stay here until the server accepts them.
  const pending = useRef(new Map<string, NotePatch>());
  const timer = useRef<number | undefined>(undefined);
  const flushing = useRef<Promise<boolean> | null>(null);

  const load = useCallback(async () => {
    const { data, error } = await getSupabase()
      .from("notes")
      .select(COLUMNS)
      .order("updated_at", { ascending: false });
    if (error) return setStatus("error");
    // Never let a reload replace text that is still waiting to be saved
    setNotes(
      (data as Note[]).map((n) => ({ ...n, ...pending.current.get(n.id) }))
    );
    if (!pending.current.size) setStatus("saved");
  }, []);

  const flush = useCallback((): Promise<boolean> => {
    window.clearTimeout(timer.current);
    const previous = flushing.current ?? Promise.resolve(true);
    const run = previous.then(async () => {
      for (const [id, patch] of [...pending.current]) {
        pending.current.delete(id);
        const table = getSupabase().from("notes");
        const { data, error: updateError } = await table
          .update({ ...patch, updated_at: new Date().toISOString() })
          .eq("id", id)
          .select("id");
        let error = updateError;
        // Deleted on another device while being edited here: put it back
        if (!error && !data?.length)
          ({ error } = await table.insert({ id, ...patch }));
        if (error) {
          // Keep the edit; anything typed meanwhile wins over it.
          pending.current.set(id, { ...patch, ...pending.current.get(id) });
          setStatus("error");
          return false;
        }
      }
      if (!pending.current.size) setStatus("saved");
      return true;
    });
    flushing.current = run;
    return run;
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial fetch
    void load();
    const warn = (e: BeforeUnloadEvent) => {
      if (pending.current.size) {
        void flush();
        e.preventDefault();
      }
    };
    window.addEventListener("beforeunload", warn);
    return () => {
      window.removeEventListener("beforeunload", warn);
      void flush();
    };
  }, [load, flush]);

  function edit(id: string, patch: NotePatch) {
    setNotes((all) =>
      all.map((n) =>
        n.id === id
          ? { ...n, ...patch, updated_at: new Date().toISOString() }
          : n
      )
    );
    pending.current.set(id, { ...pending.current.get(id), ...patch });
    setStatus("saving");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => void flush(), SAVE_DELAY);
  }

  async function create() {
    const { data, error } = await getSupabase()
      .from("notes")
      .insert({})
      .select(COLUMNS)
      .single();
    if (error) return setStatus("error");
    setNotes((all) => [data as Note, ...all]);
    setQuery("");
    open(data.id);
  }

  async function remove(id: string) {
    const { error } = await getSupabase().from("notes").delete().eq("id", id);
    if (error) return setStatus("error");
    pending.current.delete(id);
    setNotes((all) => all.filter((n) => n.id !== id));
    open(null);
  }

  function open(id: string | null) {
    setActiveId(id);
    setConfirmDelete(false);
  }

  async function signOut() {
    if (!(await flush())) return;
    await getSupabase().auth.signOut({ scope: "local" });
  }

  const q = query.trim().toLowerCase();
  const visible = notes
    .filter((n) => !q || `${n.title}\n${n.body}`.toLowerCase().includes(q))
    .sort(
      (a, b) =>
        Number(b.pinned) - Number(a.pinned) ||
        Date.parse(b.updated_at) - Date.parse(a.updated_at)
    );
  const active = notes.find((n) => n.id === activeId);

  return (
    <div className="invoice-wide">
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <div className="mr-auto min-w-0">
          <h1 className="text-3xl font-extrabold">Notes</h1>
          <p className="truncate text-sm text-text-muted">{user.email}</p>
        </div>
        <button className={ctaClass} onClick={create}>
          <Plus size={18} /> Catatan baru
        </button>
        <button className={iconClass} onClick={signOut}>
          <LogOut size={16} /> Keluar
        </button>
      </div>

      {status === "error" && (
        <div
          role="alert"
          className="mb-4 flex flex-wrap items-center gap-3 rounded-2xl border border-red-700 p-4 dark:border-red-300"
        >
          <span className="mr-auto">
            Belum tersambung ke server. Tulisan Anda masih ada di halaman ini,
            jadi jangan tutup dulu.
          </span>
          <button
            className={iconClass}
            onClick={async () => {
              if (await flush()) await load();
            }}
          >
            Coba lagi
          </button>
        </div>
      )}

      <div className="grid items-start gap-5 md:grid-cols-[300px_minmax(0,1fr)]">
        <aside className={cn(active && "hidden md:block")}>
          <label className="relative mb-3 block">
            <span className="sr-only">Cari catatan</span>
            <Search
              size={18}
              className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-text-muted"
            />
            <input
              type="search"
              className={cn(inputClass, "pl-11")}
              placeholder="Cari catatan"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <ul className="space-y-2">
            {visible.map((n) => (
              <li key={n.id}>
                <button
                  onClick={() => open(n.id)}
                  aria-current={n.id === activeId}
                  className={cn(
                    "w-full cursor-pointer rounded-2xl border border-border bg-card p-4 text-left transition-colors hover:border-primary",
                    n.id === activeId && "border-primary bg-surface"
                  )}
                >
                  <span className="flex items-center gap-2 font-bold">
                    {n.pinned && <Pin size={14} aria-label="Disematkan" />}
                    <span className="truncate">{n.title || "Tanpa judul"}</span>
                  </span>
                  <span className="block truncate text-sm text-text-muted">
                    {n.body || "Belum ada isi"}
                  </span>
                </button>
              </li>
            ))}
          </ul>
          {status !== "loading" && !visible.length && (
            <p className="py-6 text-center text-text-muted">
              {q
                ? `Tidak ada catatan yang cocok dengan “${query.trim()}”.`
                : "Belum ada catatan."}
            </p>
          )}
        </aside>

        {active ? (
          <article className="rounded-3xl border border-border bg-card p-5 md:p-7">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <button
                className={cn(iconClass, "md:hidden")}
                onClick={() => open(null)}
              >
                Semua catatan
              </button>
              <span role="status" className="mr-auto text-sm text-text-muted">
                {status === "saving" && "Menyimpan…"}
                {status === "saved" && "Tersimpan"}
                {status === "error" && "Belum tersimpan"}
              </span>
              <button
                className={iconClass}
                onClick={() => edit(active.id, { pinned: !active.pinned })}
              >
                {active.pinned ? <PinOff size={16} /> : <Pin size={16} />}
                {active.pinned ? "Lepas" : "Sematkan"}
              </button>
              {confirmDelete ? (
                <>
                  <button
                    className={cn(
                      iconClass,
                      "border-red-700 text-red-700 dark:border-red-300 dark:text-red-300"
                    )}
                    onClick={() => remove(active.id)}
                  >
                    Hapus permanen
                  </button>
                  <button
                    className={iconClass}
                    onClick={() => setConfirmDelete(false)}
                  >
                    Batal
                  </button>
                </>
              ) : (
                <button
                  className={iconClass}
                  onClick={() => setConfirmDelete(true)}
                >
                  <Trash2 size={16} /> Hapus
                </button>
              )}
            </div>
            <input
              aria-label="Judul"
              placeholder="Judul"
              maxLength={200}
              className="w-full bg-transparent text-2xl font-extrabold tracking-tight text-text placeholder:text-text-muted/60 focus:outline-none"
              value={active.title}
              onChange={(e) => edit(active.id, { title: e.target.value })}
            />
            <textarea
              aria-label="Isi catatan"
              placeholder="Tulis di sini…"
              maxLength={100000}
              className="mt-3 min-h-[50vh] w-full resize-y bg-transparent text-base leading-relaxed text-text placeholder:text-text-muted/60 focus:outline-none"
              value={active.body}
              onChange={(e) => edit(active.id, { body: e.target.value })}
            />
          </article>
        ) : (
          <div className="hidden rounded-3xl bg-surface p-12 text-center text-text-muted md:block">
            {status === "loading"
              ? "Memuat catatan…"
              : "Pilih catatan di sebelah kiri, atau buat yang baru."}
          </div>
        )}
      </div>
    </div>
  );
}
