"use client";

interface LikeButtonProps {
  isLiked: boolean;
  onToggle: () => void;
  likesCount?: number;
}

export default function LikeButton({
  isLiked,
  onToggle,
  likesCount,
}: LikeButtonProps) {
  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        onToggle();
      }}
      className={`group flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all duration-300 backdrop-blur-md border ${
        isLiked
          ? "bg-rose-500/10 border-rose-500/30 text-rose-600 shadow-sm"
          : "bg-white/70 border-white/40 text-gray-700 hover:bg-white hover:text-rose-500 hover:border-rose-200 shadow-sm"
      }`}
      title={isLiked ? "Je n'aime plus" : "J'aime"}
    >
      <svg
        className={`w-5 h-5 transition-transform duration-300 ${
          isLiked ? "fill-rose-500 text-rose-500 animate-like-pop" : "fill-transparent stroke-current group-hover:scale-110"
        }`}
        viewBox="0 0 24 24"
        strokeWidth="2"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
        />
      </svg>
      {likesCount !== undefined && (
        <span className="text-xs font-semibold">
          {likesCount + (isLiked ? 1 : 0)}
        </span>
      )}
    </button>
  );
}
