export interface Region {
  left: number;
  top: number;
  width: number;
  height: number;
}

// A Short's chosen cover is often only offered as a landscape picture: the vertical frame in the
// middle of a 16:9 area, which a 4:3 picture also letterboxes. Saving just that frame keeps the
// full resolution for the vertical player.
export function verticalFrame(width: number, height: number): Region | undefined {
  if (height >= width) {
    return undefined;
  }
  const frameHeight = Math.min(height, Math.round((width * 9) / 16));
  const frameWidth = Math.round((frameHeight * 9) / 16);
  return {
    left: Math.round((width - frameWidth) / 2),
    top: Math.round((height - frameHeight) / 2),
    width: frameWidth,
    height: frameHeight,
  };
}
