import { ExternalLink, Github } from "lucide-react";

interface ProjectLinksProps {
  title: string;
  liveUrl?: string;
  githubUrl?: string;
}

export default function ProjectLinks({
  title,
  liveUrl,
  githubUrl,
}: ProjectLinksProps) {
  // No links yet: show nothing, so there are never broken buttons.
  if (!liveUrl && !githubUrl) return null;

  return (
    <div className="flex flex-wrap items-center gap-3">
      {liveUrl && (
        <a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Live demo of ${title} (opens in a new tab)`}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#090d16]"
        >
          <ExternalLink className="w-4 h-4" aria-hidden="true" />
          <span>Live Demo</span>
        </a>
      )}
      {githubUrl && (
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`GitHub repository of ${title} (opens in a new tab)`}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-slate-200 bg-slate-800 hover:bg-slate-700 hover:text-white border border-slate-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#090d16]"
        >
          <Github className="w-4 h-4" aria-hidden="true" />
          <span>GitHub</span>
        </a>
      )}
    </div>
  );
}
