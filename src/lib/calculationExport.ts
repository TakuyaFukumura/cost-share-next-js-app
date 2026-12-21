import type {BudgetCsvRow} from '@/lib/csv';
import type {CalculationSummary, SharingMethod} from './calculation';

interface HouseholdAmounts {
    husband: number;
    wife: number;
    total: number;
}

export interface CalculationExportData {
    income: HouseholdAmounts;
    sharingMethod: SharingMethod;
    assetFormation: HouseholdAmounts;
    availableIncome: HouseholdAmounts;
    contributionRatio: {
        husband: number;
        wife: number;
    };
    contribution: HouseholdAmounts;
    remaining: HouseholdAmounts;
    budgetTotal: number;
    budgetItems: Array<Pick<BudgetCsvRow, 'category' | 'item' | 'amount'>>;
}

type CsvValue = string | number;

const escapeCsvField = (value: CsvValue) => {
    const text = String(value);
    return /[",\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
};

const formatLocalDate = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}${month}${day}`;
};

export const getCalculationExportFilename = (format: 'csv' | 'json', date = new Date()) =>
    `家計負担割合計算結果_${formatLocalDate(date)}.${format}`;

export const createCalculationExportData = (
    summary: CalculationSummary,
    budgetItems: BudgetCsvRow[],
): CalculationExportData => ({
    income: {
        husband: summary.husbandIncome,
        wife: summary.wifeIncome,
        total: summary.husbandIncome + summary.wifeIncome,
    },
    sharingMethod: summary.sharingMethod,
    assetFormation: {
        husband: summary.husbandIncome - summary.husbandAvailableIncome,
        wife: summary.wifeIncome - summary.wifeAvailableIncome,
        total: summary.husbandIncome + summary.wifeIncome
            - summary.husbandAvailableIncome - summary.wifeAvailableIncome,
    },
    availableIncome: {
        husband: summary.husbandAvailableIncome,
        wife: summary.wifeAvailableIncome,
        total: summary.totalAvailableIncome,
    },
    contributionRatio: {
        husband: summary.husbandRatio,
        wife: summary.wifeRatio,
    },
    contribution: {
        husband: summary.husbandContribution,
        wife: summary.wifeContribution,
        total: summary.husbandContribution + summary.wifeContribution,
    },
    remaining: {
        husband: summary.husbandRemaining,
        wife: summary.wifeRemaining,
        total: summary.totalRemaining,
    },
    budgetTotal: summary.totalBudget,
    budgetItems: budgetItems.map(({category, item, amount}) => ({category, item, amount})),
});

export const serializeCalculationCsv = (data: CalculationExportData) => {
    const rows: CsvValue[][] = [
        ['区分', '項目', '夫', '妻', '世帯合計'],
        [
            '計算結果',
            '負担方法',
            '',
            '',
            data.sharingMethod === 'equal_split' ? '完全折半' : '収入割合',
        ],
        ['計算結果', '手取り月収（円）', data.income.husband, data.income.wife, data.income.total],
        ['計算結果', '資産形成分控除額（円）', data.assetFormation.husband, data.assetFormation.wife, data.assetFormation.total],
        ['計算結果', '負担計算対象収入（円）', data.availableIncome.husband, data.availableIncome.wife, data.availableIncome.total],
        [
            '計算結果',
            '負担割合（%）',
            (data.contributionRatio.husband * 100).toFixed(1),
            (data.contributionRatio.wife * 100).toFixed(1),
            ((data.contributionRatio.husband + data.contributionRatio.wife) * 100).toFixed(1),
        ],
        ['計算結果', '支出（円）', data.contribution.husband, data.contribution.wife, data.contribution.total],
        ['計算結果', '拠出後の残額（円）', data.remaining.husband, data.remaining.wife, data.remaining.total],
        ['共通予算', '合計（円）', '', '', data.budgetTotal],
        ...data.budgetItems.map(({item, amount}) => ['共通予算', item, '', '', amount]),
    ];

    return `\uFEFF${rows.map((row) => row.map(escapeCsvField).join(',')).join('\r\n')}`;
};

export const serializeCalculationJson = (data: CalculationExportData) => JSON.stringify(data, null, 2);
