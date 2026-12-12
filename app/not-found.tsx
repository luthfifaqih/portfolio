import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-xl flex-col items-start justify-center gap-4 px-5">
      <h1 className="text-4xl font-extrabold tracking-tight">Halaman tidak ditemukan</h1>
      <p className="text-soft">Alamat yang Anda buka tidak tersedia.</p>
      <Link className="button button-primary" href="/">
        Kembali ke portofolio
      </Link>
    </main>
  );
}
