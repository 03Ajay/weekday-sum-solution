const { solution } = require('./weekdaySum');

describe('solution', () => {
    test('Example 1: all days present', () => {
        const D = {'2020-01-01':4, '2020-01-02':4, '2020-01-03':6, '2020-01-04':8, '2020-01-05':2, '2020-01-06':-6, '2020-01-07':2, '2020-01-08':-2};
        const expected = { 'Mon': -6, 'Tue': 2, 'Wed': 2, 'Thu': 4, 'Fri': 6, 'Sat': 8, 'Sun': 2 };
        expect(solution(D)).toEqual(expected);
    });
    test('Example 2: missing Thu & Fri', () => {
        const D = {'2020-01-01':6, '2020-01-04':12, '2020-01-05':14, '2020-01-06':2, '2020-01-07':4};
        const expected = { 'Mon': 2, 'Tue': 4, 'Wed': 6, 'Thu': 8, 'Fri': 10, 'Sat': 12, 'Sun': 14 };
        expect(solution(D)).toEqual(expected);
    });
    test('Handles negative and large values', () => {
        const D = {'2020-01-05':1000000, '2020-01-06':-1000000, '2020-01-07':0};
        const expected = { 'Mon': -1000000, 'Tue': 0, 'Wed': 0, 'Thu': 0, 'Fri': 0, 'Sat': 0, 'Sun': 1000000 };
        expect(solution(D)).toEqual(expected);
    });
    test('Only Mon and Sun present', () => {
        const D = {'2020-01-06':10, '2020-01-05':20};
        const expected = { 'Mon': 10, 'Tue': 15, 'Wed': 15, 'Thu': 15, 'Fri': 15, 'Sat': 15, 'Sun': 20 };
        expect(solution(D)).toEqual(expected);
    });
});
