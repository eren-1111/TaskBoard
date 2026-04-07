import { PriorityLabelPipe } from './priority-label-pipe';

describe('PriorityLabelPipe', () => {
  const pipe = new PriorityLabelPipe();

  it('should transform "HIGH" to "Haute"', () => {
    expect(pipe.transform('HIGH')).toBe('Haute');
  });

  it('should return "Basse" for "LOW"', () => {
    expect(pipe.transform('LOW')).toBe('Basse');
  });
});