"use client";

import Image from "next/image";
import LikeButton from "./LikeButton";

export interface UnsplashPhoto {
  id: string;
  alt_description: string | null;
  description: string | null;
  urls: {
    regular: string;
    small: string;
    thumb: string;
  };
  user: {
    name: string;
    username: string;
    profile_image: {
      small: string;
    };
  };
  likes: number;
}

interface PhotoCardProps {
  photo: UnsplashPhoto;
  isLiked: boolean;
  onToggleLike: (photoId: string) => void;
}

export default function PhotoCard({
  photo,
  isLiked,
  onToggleLike,
}: PhotoCardProps) {
  return (
    <div className="group relative rounded-2xl overflow-hidden bg-gray-100 border border-gray-200/60 shadow-xs hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Image
          src={photo.urls.regular}
          alt={photo.alt_description || photo.description || "Unsplash Photo"}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4">
          <div className="flex justify-end">
            <span className="text-[10px] font-semibold text-white/90 bg-black/40 backdrop-blur-md px-2 py-1 rounded-md uppercase tracking-wider">
              HD
            </span>
          </div>

          <div className="flex items-center justify-between text-white">
            <div className="flex items-center gap-2.5 overflow-hidden">
              {photo.user.profile_image?.small && (
                <Image
                  src={photo.user.profile_image.small}
                  alt={photo.user.name}
                  width={32}
                  height={32}
                  className="rounded-full border border-white/40 shadow-xs flex-shrink-0"
                />
              )}
              <div className="truncate">
                <p className="text-xs font-semibold truncate leading-snug">
                  {photo.user.name}
                </p>
                <p className="text-[10px] text-white/70 truncate">
                  @{photo.user.username}
                </p>
              </div>
            </div>

            <LikeButton
              isLiked={isLiked}
              onToggle={() => onToggleLike(photo.id)}
              likesCount={photo.likes}
            />
          </div>
        </div>
      </div>

      <div className="p-3 bg-white flex items-center justify-between border-t border-gray-100 sm:hidden">
        <div className="flex items-center gap-2 truncate">
          <p className="text-xs font-medium text-gray-800 truncate">
            {photo.user.name}
          </p>
        </div>
        <LikeButton
          isLiked={isLiked}
          onToggle={() => onToggleLike(photo.id)}
          likesCount={photo.likes}
        />
      </div>
    </div>
  );
}
