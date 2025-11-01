"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import {
  MdArrowBack,
  MdEdit,
  MdSave,
  MdUpload,
  MdClose,
  MdEmail,
  MdPhone,
  MdLocationOn,
  MdLanguage,
  MdSchedule,
  MdPerson,
} from "react-icons/md";
import { db, storage } from "@/lib/firebase/client";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import {
  INITIAL_PROFILE,
  LANGUAGE_OPTIONS,
  TIMEZONE_OPTIONS,
} from "../constants/profile";
import { Profile } from "../types/profile";

export default function ProfilePage() {
  const uid = "demoUser";
  const [form, setForm] = useState<Profile>(INITIAL_PROFILE);
  const [avatarSrc, setAvatarSrc] = useState<string>(INITIAL_PROFILE.avatar ?? "");
  const [saving, setSaving] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const fileRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    async function fetchProfile() {
      const docRef = doc(db, "users", uid);
      const snap = await getDoc(docRef);
      if (snap.exists()) {
        const data = snap.data() as Profile;
        setForm(data);
        setAvatarSrc(data.avatar ?? "");
      }
    }
    fetchProfile();
  }, []);

  function onChange<K extends keyof Profile>(key: K, value: Profile[K]) {
    setForm((s) => ({ ...s, [key]: value }));
  }

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;

    const url = URL.createObjectURL(f);
    setAvatarSrc(url);

    const storageRef = ref(storage, `avatars/${uid}-${Date.now()}`);
    await uploadBytes(storageRef, f);
    const downloadURL = await getDownloadURL(storageRef);
    onChange("avatar", downloadURL);
  }

  async function save() {
    setSaving(true);
    await setDoc(doc(db, "users", uid), form);
    setSaving(false);
    setModalOpen(false);
  }

  return (
    <>
      <div
        className={clsx(
          "min-h-screen p-6 transition-all",
          modalOpen && "blur-sm pointer-events-none"
        )}
      >
        {/* Üst şerit + geri butonu + düzenle */}
        <div className="mb-6 flex items-center justify-between">
          <Link
            href="/dashboard"
            className="flex items-center gap-2 text-sky-400 text-sm hover:underline"
          >
            <MdArrowBack /> Panele dön
          </Link>

          <button
            onClick={() => setModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl border border-indigo-600 bg-indigo-800/40 text-white text-sm hover:bg-indigo-800/60"
          >
            <MdEdit /> Düzenle
          </button>
        </div>

        {/* HERO Card */}
        <div className="relative overflow-hidden rounded-3xl border border-indigo-700 bg-linear-to-br from-indigo-950/70 via-indigo-900/40 to-sky-900/30">
          {/* Kapak/arka plan ışık efekti */}
          <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-sky-500/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-fuchsia-500/10 blur-3xl" />

          <div className="p-6 md:p-10">
            <div className="grid gap-8 md:grid-cols-[220px,1fr] items-start">
              {/* Avatar kartı */}
              <div className="relative">
                <div className="relative mx-auto h-44 w-44">
                  <div className="absolute inset-0 rounded-2xl bg-linear-to-tr from-sky-400/30 to-fuchsia-400/30 blur-sm" />
                  <div className="relative h-full w-full rounded-2xl ring-1 ring-indigo-700 overflow-hidden">
                    {avatarSrc ? (
                      <Image
                        src={avatarSrc}
                        alt={form.name || "Avatar"}
                        fill
                        sizes="176px"
                        className="object-cover"
                      />
                    ) : (
                      <div className="w-full h-full grid place-items-center bg-linear-to-tr from-sky-500 to-indigo-500 text-6xl font-bold text-white">
                        {form.name?.[0] ?? "N"}
                      </div>
                    )}
                  </div>

                  {/* Yükle label */}
                  <label className="absolute -bottom-2 right-1 flex items-center gap-1 px-3 h-9 bg-indigo-800/80 hover:bg-indigo-800 border border-indigo-700 rounded-xl text-white text-xs cursor-pointer">
                    <MdUpload /> Avatar değiştir
                    <input
                      ref={fileRef}
                      type="file"
                      accept="image/*"
                      onChange={onFile}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              {/* İsim & mini chipler */}
              <div className="space-y-4">
                <h1 className="text-2xl md:text-3xl font-semibold text-white tracking-tight flex items-center gap-2">
                  <MdPerson className="opacity-70" />
                  {form.name || "Ad Soyad"}
                </h1>

                <div className="flex flex-wrap gap-2">
                  {form.location && (
                    <Chip icon={<MdLocationOn />} label={form.location} />
                  )}
                  {form.language && (
                    <Chip icon={<MdLanguage />} label={form.language} />
                  )}
                  {form.timezone && (
                    <Chip icon={<MdSchedule />} label={form.timezone} />
                  )}
                </div>

                {/* İletişim satırları */}
                <div className="grid sm:grid-cols-2 gap-3">
                  <InfoRow icon={<MdEmail />} label="E-posta" value={form.email || "-"} />
                  <InfoRow icon={<MdPhone />} label="Telefon" value={form.phone || "-"} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Alt Kartlar */}
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          {/* Hakkımda */}
          <Card title="Hakkımda" className="lg:col-span-2">
            <p className="text-white/90 leading-relaxed whitespace-pre-line">
              {form.bio?.trim() || "Kısaca kendinizden bahsedin…"}
            </p>
          </Card>

          {/* Tercihler */}
          <Card title="Tercihler">
            <div className="space-y-3">
              <PrefRow label="Dil" value={form.language || "-"} />
              <PrefRow label="Zaman Dilimi" value={form.timezone || "-"} />
              <PrefRow label="Konum" value={form.location || "-"} />
            </div>

            <button
              onClick={() => setModalOpen(true)}
              className="mt-5 w-full py-2 rounded-xl bg-indigo-700 text-white text-sm flex items-center justify-center gap-2 hover:bg-indigo-600"
            >
              <MdEdit /> Tercihleri Düzenle
            </button>
          </Card>
        </div>
      </div>

      {/* Düzenleme Modalı */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-indigo-950/95 backdrop-blur-md p-6 rounded-2xl w-full max-w-lg space-y-4 relative border border-indigo-800">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-4 right-4 text-white text-xl hover:opacity-80"
            >
              <MdClose />
            </button>

            <div className="relative w-40 h-40 rounded-2xl overflow-hidden ring-1 ring-indigo-700 mx-auto">
              {avatarSrc ? (
                <Image
                  src={avatarSrc}
                  alt={form.name || "Avatar"}
                  fill
                  sizes="160px"
                  className="object-cover"
                />
              ) : (
                <div className="w-full h-full grid place-items-center bg-linear-to-tr from-sky-500 to-indigo-500 text-5xl font-bold text-white">
                  {form.name?.[0] ?? "N"}
                </div>
              )}
              <label className="absolute bottom-2 right-2 flex items-center gap-1 px-2 h-8 bg-indigo-800/70 hover:bg-indigo-800 border border-indigo-700 rounded-lg text-white text-xs cursor-pointer">
                <MdUpload /> Değiştir
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  onChange={onFile}
                  className="hidden"
                />
              </label>
            </div>

            <Editable label="Ad Soyad" value={form.name} onChange={(v) => onChange("name", v)} />
            <Editable label="E-posta" value={form.email} onChange={(v) => onChange("email", v)} />
            <Editable label="Telefon" value={form.phone ?? ""} onChange={(v) => onChange("phone", v)} />
            <Editable label="Konum" value={form.location ?? ""} onChange={(v) => onChange("location", v)} />

            <div>
              <label className="text-sm text-white/70">Dil</label>
              <select
                value={form.language ?? ""}
                onChange={(e) => onChange("language", e.target.value)}
                className="w-full mt-1 rounded-lg bg-indigo-900/40 border border-indigo-700 text-white text-sm px-3 py-2 outline-none"
              >
                {LANGUAGE_OPTIONS.map((o) => (
                  <option key={o} value={o} className="bg-indigo-950">
                    {o}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-sm text-white/70">Zaman Dilimi</label>
              <select
                value={form.timezone ?? ""}
                onChange={(e) => onChange("timezone", e.target.value)}
                className="w-full mt-1 rounded-lg bg-indigo-900/40 border border-indigo-700 text-white text-sm px-3 py-2 outline-none"
              >
                {TIMEZONE_OPTIONS.map((o) => (
                  <option key={o} value={o} className="bg-indigo-950">
                    {o}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-sm text-white/70">Hakkımda</label>
              <textarea
                value={form.bio ?? ""}
                onChange={(e) => onChange("bio", e.target.value)}
                rows={4}
                placeholder="Kısaca kendinizden bahsedin…"
                className="w-full mt-1 rounded-lg bg-indigo-900/40 border border-indigo-700 text-white text-sm p-3 outline-none"
              />
            </div>

            <button
              onClick={save}
              disabled={saving}
              className="w-full mt-2 py-2 rounded-xl bg-indigo-700 text-white text-sm flex items-center justify-center gap-2 disabled:opacity-60 hover:bg-indigo-600"
            >
              <MdSave /> {saving ? "Kaydediliyor..." : "Kaydet"}
            </button>
          </div>
        </div>
      )}
    </>
  );
}

/* ---------------------- küçük bileşenler ---------------------- */

function Card({
  title,
  children,
  className,
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={clsx(
        "rounded-2xl border border-indigo-700 bg-indigo-950/40 p-5",
        "shadow-[0_0_0_1px_rgba(99,102,241,0.15)] backdrop-blur",
        className
      )}
    >
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-white/95 font-semibold">{title}</h2>
      </div>
      {children}
    </div>
  );
}

function Chip({ icon, label }: { icon?: React.ReactNode; label: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-sky-500/40 bg-sky-400/10 px-3 py-1 text-xs text-sky-200">
      {icon ? <i className="text-sky-300">{icon}</i> : null}
      {label}
    </span>
  );
}

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-indigo-700/70 bg-indigo-900/20 px-4 py-3 flex items-start gap-3">
      <div className="mt-0.5 text-sky-300">{icon}</div>
      <div>
        <p className="text-xs text-white/60">{label}</p>
        <p className="text-sm text-white">{value}</p>
      </div>
    </div>
  );
}

function PrefRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between rounded-lg bg-indigo-900/20 border border-indigo-800 px-4 py-3">
      <span className="text-sm text-white/70">{label}</span>
      <span className="text-sm text-white/95">{value}</span>
    </div>
  );
}

function Editable({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  const [edit, setEdit] = useState(false);
  return (
    <div className="grid gap-1">
      <label className="text-sm text-white/70">{label}</label>
      <div className="flex items-center gap-2">
        <input
          readOnly={!edit}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={clsx(
            "h-10 w-full rounded-lg bg-indigo-900/40 border border-indigo-700 text-sm text-white px-3 outline-none transition",
            edit ? "border-indigo-400 ring-1 ring-indigo-400/40" : ""
          )}
        />
        <button
          onClick={() => setEdit((p) => !p)}
          className="h-10 w-10 grid place-items-center rounded-lg border border-indigo-700 bg-indigo-800/40 text-white hover:bg-indigo-800"
          title={edit ? "Kaydet" : "Düzenle"}
        >
          {edit ? <MdSave /> : <MdEdit />}
        </button>
      </div>
    </div>
  );
}


// Eğitim hayatım ve tecrübelerim doğrultusunda farklı insanlarla birlikte çalışma, bir takımda yer alma ve birlikte üretebilmeyi öğrenme fırsatım oldu. Bu nedenle takımınıza kolaylıkla adapte olacağımı düşünüyorum.

// İşini severek yapan ve detayları çok önemseyen biriyim. İnsan ilişkileri noktasında esnek olmanın bana verimlilik olarak geri döndüğünü sıklıkla tecrübe ettim. Yeni şeyler öğrenmeyi, yeteneklerimi geliştirmeyi çok önemsiyor, bu amaçla insan ilişkilerinin öğreticiliğinden faydalanmak gerektiğini düşünüyorum. Ekibimdeki insanlarla bilgi alışverişinde bulunmak benim için bu nedenle çok önemli.

// Fikir geliştirmenin zihni, dolayısıyla bedeni sürekli aktif tuttuğunun bilincinde olarak hem iş hem de bireysel hayatta yaratıcı olmanın önemli olduğunu düşünüyorum. Sık sık not aldığım taze fikirlerim var ve bunu kurumunuza katkıda bulunma noktasında kullanmak için sabırsızlanıyorum.