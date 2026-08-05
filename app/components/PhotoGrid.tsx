"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import PhotoCard, { UnsplashPhoto } from "./PhotoCard";

export default function PhotoGrid() {
  const [photos, setPhotos] = useState<UnsplashPhoto[]>([]);
  const [userLikes, setUserLikes] = useState<Set<string>>(new Set());
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const observerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    async function fetchUserLikes() {
      try {
        const res = await fetch("/api/likes");
        if (res.ok) {
          const data = await res.json();
          setUserLikes(new Set(data.likes || []));
        }
      } catch {
        // ignore error
      }
    }
    fetchUserLikes();
  }, []);

  const loadPhotos = useCallback(async (pageNum: number) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/photos?page=${pageNum}&per_page=12`);
      if (!res.ok) {
        setHasMore(false);
        setLoading(false);
        return;
      }
      const newPhotos: UnsplashPhoto[] = await res.json();
      if (newPhotos.length === 0) {
        setHasMore(false);
      } else {
        setPhotos((prev) => {
          const existingIds = new Set(prev.map((p) => p.id));
          const filteredNew = newPhotos.filter((p) => !existingIds.has(p.id));
          return [...prev, ...filteredNew];
        });
      }
    } catch {
      setHasMore(false);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPhotos(page);
  }, [page, loadPhotos]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loading) {
          setPage((prev) => prev + 1);
        }
      },
      { threshold: 0.5 }
    );

    const currentObserverRef = observerRef.current;
    if (currentObserverRef) {
      observer.observe(currentObserverRef);
    }

    return () => {
      if (currentObserverRef) {
        observer.unobserve(currentObserverRef);
      }
    };
  }, [hasMore, loading]);

  const handleToggleLike = async (photoId: string) => {
    setUserLikes((prev) => {
      const next = new Set(prev);
      if (next.has(photoId)) {
        next.delete(photoId);
      } else {
        next.add(photoId);
      }
      return next;
    });

    try {
      const res = await fetch("/api/likes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ photoId }),
      });

      if (!res.ok) {
        setUserLikes((prev) => {
          const next = new Set(prev);
          if (next.has(photoId)) {
            next.delete(photoId);
          } else {
            next.add(photoId);
          }
          return next;
        });
      }
    } catch {
      setUserLikes((prev) => {
        const next = new Set(prev);
        if (next.has(photoId)) {
          next.delete(photoId);
        } else {
          next.add(photoId);
        }
        return next;
      });
    }
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {photos.map((photo) => (
          <PhotoCard
            key={photo.id}
            photo={photo}
            isLiked={userLikes.has(photo.id)}
            onToggleLike={handleToggleLike}
          />
        ))}

        {loading &&
          Array.from({ length: 8 }).map((_, idx) => (
            <div key={idx} className="space-y-3">
              <div className="skeleton aspect-[4/3] w-full rounded-2xl" />
            </div>
          ))}
      </div>

      {hasMore && (
        <div
          ref={observerRef}
          className="h-16 flex items-center justify-center text-sm text-gray-400 font-medium"
        >
          {loading ? (
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
              <span>Chargement des nouvelles photos...</span>
            </div>
          ) : (
            <span>Défilez vers le bas pour charger plus d&apos;images</span>
          )}
        </div>
      )}

      {!hasMore && photos.length > 0 && (
        <p className="text-center text-sm text-gray-400 py-8">
          Vous avez atteint la fin de la galerie.
        </p>
      )}
    </div>
  );
}
