import { Download } from "lucide-react";

import { RESUME_PATH } from "@/lib/site";

export default function Resume() {
  return (
    <main className="bg-page text-slate-900 flex-1">
      <div className="max-w-5xl mx-auto px-8 py-16">
        <h1 className="text-4xl font-bold mb-4">My Resume</h1>

        <p className="text-lg text-slate-600 mb-6">
          Explore my education, technical skills, work experience, and
          professional qualifications.
        </p>

        <a
          href={RESUME_PATH}
          download
          className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition mb-8"
        >
          <Download size={20} />
          Download Resume
        </a>

        <iframe
          src={RESUME_PATH}
          title="My Professional Resume"
          className="w-full h-250 border border-slate-200 rounded-lg shadow-sm"
        />
      </div>
    </main>
  );
}
