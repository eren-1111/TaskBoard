import { DateRelativePipe } from './date-relative-pipe';

describe('DateRelativePipe', () => {
  const pipe = new DateRelativePipe();

  it('should return "Aujourd\'hui" for current date', () => {
    const today = new Date().toISOString();
    expect(pipe.transform(today)).toBe("Aujourd'hui");
  });

  it('should return the date for past/future dates', () => {
    const pastDate = '2020-01-01';
    expect(pipe.transform(pastDate)).toContain('2020');
  });
});