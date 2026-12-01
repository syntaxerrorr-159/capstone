import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-md border p-8 text-center space-y-6">
        <span className="text-xs font-bold uppercase tracking-wider bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
          AICW Capstone Project • B2B Trade & AI Verification
        </span>
        <h1 className="text-3xl font-extrabold text-slate-900">
          B2B Wholesale Marketplace & AI Licence Verification
        </h1>
        <p className="text-slate-600 text-sm">
          Automated GSTIN extraction and Computer Vision tamper detection for wholesaler and dealer onboarding.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
          <Link
            href="/register"
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-xl transition"
          >
            1. Partner Register
          </Link>
          <Link
            href="/admin"
            className="bg-slate-800 hover:bg-slate-900 text-white font-semibold py-3 px-4 rounded-xl transition"
          >
            2. Admin Approval
          </Link>
          <Link
            href="/products"
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-4 rounded-xl transition"
          >
            3. Wholesale Store
          </Link>
        </div>
      </div>
    </main>
  );
}