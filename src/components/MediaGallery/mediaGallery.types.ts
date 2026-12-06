export interface MediaGalleryLabels {
  carousel: string;
  previous: string;
  next: string;
  open: string;
  close: string;
  /** Prefix for generated alt text and thumbnail labels: `${photo} ${index}`. */
  photo: string;
}

export interface MediaGalleryImage {
  src: string;
  width: number;
  height: number;
  alt?: string;
}
