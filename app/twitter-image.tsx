import OpengraphImage, { alt, size, contentType } from "./opengraph-image";

// Bump this ID when the social preview changes so X receives a new image URL
// instead of reusing its cached preview.
export function generateImageMetadata() {
  return [{ id: "v2", alt, size, contentType }];
}

export default async function TwitterImage() {
  return OpengraphImage();
}
