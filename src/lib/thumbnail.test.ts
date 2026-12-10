import { describe, expect, it } from 'vitest';
import { verticalFrame } from './thumbnail.ts';

describe('verticalFrame', () => {
  it('leaves a vertical picture whole', () => {
    expect(verticalFrame(1080, 1920)).toBeUndefined();
  });

  it('takes the middle of a 16:9 picture', () => {
    expect(verticalFrame(1280, 720)).toEqual({ left: 438, top: 0, width: 405, height: 720 });
  });

  it('skips the letterbox of a 4:3 picture', () => {
    expect(verticalFrame(480, 360)).toEqual({ left: 164, top: 45, width: 152, height: 270 });
  });
});
