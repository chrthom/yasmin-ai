import { formatDuration } from '../duration';

describe('duration', () => {
  describe('formatDuration', () => {
    it('renders zero as 0s', () => {
      expect(formatDuration(0)).toBe('0s');
    });

    it('renders a sub-second input as 0s', () => {
      expect(formatDuration(999)).toBe('0s');
    });

    it('omits zero components for an exact hour', () => {
      expect(formatDuration(3_600_000)).toBe('1h');
    });

    it('combines minutes and seconds', () => {
      expect(formatDuration(90_000)).toBe('1m 30s');
    });

    it('combines hours, minutes and seconds', () => {
      expect(formatDuration(2 * 3_600_000 + 5 * 60_000 + 10_000)).toBe('2h 5m 10s');
    });

    it('omits a zero middle component', () => {
      expect(formatDuration(3_600_000 + 10_000)).toBe('1h 10s');
    });

    it('renders a bare seconds value without padding', () => {
      expect(formatDuration(7_000)).toBe('7s');
    });
  });
});
