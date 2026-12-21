import {calculateHouseholdSummary} from '@/lib/calculation';

describe('calculateHouseholdSummary', () => {
    it('収入割合では資産形成分控除後の収入比で計算する', () => {
        const summary = calculateHouseholdSummary({
            husbandIncome: 230000,
            wifeIncome: 200000,
            totalBudget: 180000,
            sharingMethod: 'income_ratio',
        });

        expect(summary.husbandRatio).toBeCloseTo(180000 / 330000);
        expect(summary.wifeRatio).toBeCloseTo(150000 / 330000);
        expect(summary.husbandContribution).toBe(98182);
        expect(summary.wifeContribution).toBe(81818);
        expect(summary.totalRemaining).toBe(150000);
    });

    it('完全折半では収入にかかわらず半分ずつ負担し、奇数円は夫側を切り上げる', () => {
        const summary = calculateHouseholdSummary({
            husbandIncome: 150000,
            wifeIncome: 100000,
            totalBudget: 199001,
            sharingMethod: 'equal_split',
        });

        expect(summary.husbandRatio).toBe(0.5);
        expect(summary.wifeRatio).toBe(0.5);
        expect(summary.husbandContribution).toBe(99501);
        expect(summary.wifeContribution).toBe(99500);
        expect(summary.husbandContribution + summary.wifeContribution).toBe(199001);
        expect(summary.husbandRemaining).toBe(499);
        expect(summary.wifeRemaining).toBe(-49500);
        expect(summary.totalRemaining).toBe(-49001);
    });

    it('完全折半では負担計算対象収入が0円でも予算を折半する', () => {
        const summary = calculateHouseholdSummary({
            husbandIncome: 40000,
            wifeIncome: 30000,
            totalBudget: 101,
            sharingMethod: 'equal_split',
        });

        expect(summary.totalAvailableIncome).toBe(0);
        expect(summary.husbandRatio).toBe(0.5);
        expect(summary.wifeRatio).toBe(0.5);
        expect(summary.husbandContribution).toBe(51);
        expect(summary.wifeContribution).toBe(50);
        expect(summary.husbandRemaining).toBe(-51);
        expect(summary.wifeRemaining).toBe(-50);
        expect(summary.totalRemaining).toBe(-101);
    });

    it('収入割合で負担計算対象収入が0円なら従来どおり支出と残額を0にする', () => {
        const summary = calculateHouseholdSummary({
            husbandIncome: 40000,
            wifeIncome: 30000,
            totalBudget: 101,
            sharingMethod: 'income_ratio',
        });

        expect(summary.husbandRatio).toBe(0);
        expect(summary.wifeRatio).toBe(0);
        expect(summary.husbandContribution).toBe(0);
        expect(summary.wifeContribution).toBe(0);
        expect(summary.husbandRemaining).toBe(0);
        expect(summary.wifeRemaining).toBe(0);
        expect(summary.totalRemaining).toBe(0);
    });
});
