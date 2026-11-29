import { describe, expect, it } from 'vitest';
import courses from '../riverCourses.json';

describe('Guatemala river courses', () => {
  it('joins Chixoy and La Pasión at the start of the Usumacinta', () => {
    const confluence = [16.469, -90.54];
    expect(courses.Chixoy.at(-1)).toEqual(confluence);
    expect(courses['La Pasión'].at(-1)).toEqual(confluence);
    expect(courses.Usumacinta[0]).toEqual(confluence);
    expect(courses.Usumacinta).toContainEqual([16.484, -90.634]);
    expect(courses.Usumacinta.at(-1)).toEqual([17.375, -91.415]);
  });
});
