// A frame is shown only once it is fetched and decoded, so a swap never leaves a gap.
export async function decoded(images: Iterable<HTMLImageElement>): Promise<boolean> {
  const results = await Promise.allSettled(
    [...images].map((image) => {
      // A lazy image that has not started loading would keep decode() waiting.
      image.loading = 'eager';
      return image.decode();
    }),
  );
  return results.every((result) => result.status === 'fulfilled');
}
