import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getPublicHeroSlides,
  getAllHeroSlides,
  getHeroSlideById,
  createHeroSlide,
  updateHeroSlide,
  deleteHeroSlide,
  reorderHeroSlides,
  uploadHeroImage,
} from "../admin/services/heroSlidesApi";

export const HERO_SLIDES_KEY = ["heroSlides"];
export const PUBLIC_HERO_SLIDES_KEY = ["publicHeroSlides"];

// ---------- PUBLIC ----------
export const usePublicHeroSlides = () =>
  useQuery({
    queryKey: PUBLIC_HERO_SLIDES_KEY,
    queryFn: getPublicHeroSlides,
    staleTime: 1000 * 60 * 5,
  });

// ---------- ADMIN ----------
export const useAllHeroSlides = () =>
  useQuery({
    queryKey: HERO_SLIDES_KEY,
    queryFn: getAllHeroSlides,
  });

export const useHeroSlide = (id) =>
  useQuery({
    queryKey: [...HERO_SLIDES_KEY, id],
    queryFn: () => getHeroSlideById(id),
    enabled: !!id,
  });

export const useCreateHeroSlide = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: createHeroSlide,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: HERO_SLIDES_KEY });
      qc.invalidateQueries({ queryKey: PUBLIC_HERO_SLIDES_KEY });
    },
  });
};

export const useUpdateHeroSlide = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: updateHeroSlide,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: HERO_SLIDES_KEY });
      qc.invalidateQueries({ queryKey: PUBLIC_HERO_SLIDES_KEY });
    },
  });
};

export const useDeleteHeroSlide = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: deleteHeroSlide,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: HERO_SLIDES_KEY });
      qc.invalidateQueries({ queryKey: PUBLIC_HERO_SLIDES_KEY });
    },
  });
};

export const useReorderHeroSlides = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: reorderHeroSlides,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: HERO_SLIDES_KEY });
      qc.invalidateQueries({ queryKey: PUBLIC_HERO_SLIDES_KEY });
    },
  });
};

export const useUploadHeroImage = () =>
  useMutation({ mutationFn: uploadHeroImage });