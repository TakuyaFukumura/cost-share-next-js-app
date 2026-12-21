import {calculateHouseholdSummary, type SharingMethod} from '@/lib/calculation';
import {
    createCalculationExportData,
    getCalculationExportFilename,
    serializeCalculationCsv,
    serializeCalculationJson,
} from '@/lib/calculationExport';

describe('calculation export', () => {
    const createExportData = (
        husbandIncome: number,
        wifeIncome: number,
        budgetItems: Array<{category: string; item: string; amount: number; isActive: boolean}>,
        sharingMethod: SharingMethod = 'income_ratio',
    ) => {
        const totalBudget = budgetItems.reduce((sum, item) => sum + item.amount, 0);
        const summary = calculateHouseholdSummary({husbandIncome, wifeIncome, totalBudget, sharingMethod});
        return createCalculationExportData(summary, budgetItems);
    };

    it('CSVをBOM付きCRLFで出力し、各項目をエスケープする', () => {
        const data = createExportData(230000, 200000, [
            {category: 'fixed_cost', item: '食費, "特別"\n分', amount: 12000, isActive: true},
        ]);

        const csv = serializeCalculationCsv(data);

        expect(csv.startsWith('\uFEFF')).toBe(true);
        expect(csv).toContain('\r\n計算結果,負担方法,,,収入割合');
        expect(csv).toContain('\r\n計算結果,負担割合（%）,54.5,45.5,100.0');
        expect(csv).toContain('"食費, ""特別""\n分"');
        expect(csv).not.toContain('食費, "特別"');
        expect(csv).toContain('\r\n共通予算,合計（円）,,,12000');
    });

    it('JSONに画面の計算値と共通予算項目を格納する', () => {
        const data = createExportData(230000, 200000, [
            {category: 'fixed_cost', item: '家賃', amount: 150000, isActive: true},
            {category: 'investment', item: '共通貯金', amount: 30000, isActive: true},
        ]);

        const json = JSON.parse(serializeCalculationJson(data));

        expect(json.income).toEqual({husband: 230000, wife: 200000, total: 430000});
        expect(json.sharingMethod).toBe('income_ratio');
        expect(json.contributionRatio.husband).toBeCloseTo(180000 / 330000);
        expect(json.contribution).toEqual({husband: 98182, wife: 81818, total: 180000});
        expect(json.budgetTotal).toBe(180000);
        expect(json.budgetItems).toEqual([
            {category: 'fixed_cost', item: '家賃', amount: 150000},
            {category: 'investment', item: '共通貯金', amount: 30000},
        ]);
    });

    it('負担計算対象収入が0円なら支出合計と残額を0にし、予算総額は保持する', () => {
        const data = createExportData(40000, 30000, [
            {category: 'fixed_cost', item: '家賃', amount: 100000, isActive: true},
        ]);
        const json = JSON.parse(serializeCalculationJson(data));
        const csv = serializeCalculationCsv(data);

        expect(json.contribution).toEqual({husband: 0, wife: 0, total: 0});
        expect(json.remaining).toEqual({husband: 0, wife: 0, total: 0});
        expect(json.sharingMethod).toBe('income_ratio');
        expect(json.budgetTotal).toBe(100000);
        expect(csv).toContain('\r\n計算結果,負担方法,,,収入割合');
        expect(csv).toContain('\r\n計算結果,支出（円）,0,0,0');
        expect(csv).toContain('\r\n共通予算,合計（円）,,,100000');
    });

    it('完全折半の方式と0円収入時の負担額をCSV・JSONに出力する', () => {
        const data = createExportData(40000, 30000, [
            {category: 'fixed_cost', item: '家賃', amount: 101, isActive: true},
        ], 'equal_split');
        const json = JSON.parse(serializeCalculationJson(data));
        const csv = serializeCalculationCsv(data);

        expect(json.sharingMethod).toBe('equal_split');
        expect(json.contributionRatio).toEqual({husband: 0.5, wife: 0.5});
        expect(json.contribution).toEqual({husband: 51, wife: 50, total: 101});
        expect(json.remaining).toEqual({husband: -51, wife: -50, total: -101});
        expect(csv).toContain('\r\n計算結果,負担方法,,,完全折半');
        expect(csv).toContain('\r\n計算結果,負担割合（%）,50.0,50.0,100.0');
        expect(csv).toContain('\r\n計算結果,支出（円）,51,50,101');
    });

    it('端末のローカル日付でファイル名を作る', () => {
        const date = new Date(2026, 11, 18);

        expect(getCalculationExportFilename('csv', date)).toBe('家計負担割合計算結果_20261218.csv');
        expect(getCalculationExportFilename('json', date)).toBe('家計負担割合計算結果_20261218.json');
    });
});
