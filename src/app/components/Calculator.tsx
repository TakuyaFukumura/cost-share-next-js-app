'use client';

import {useMemo, useState} from 'react';
import {
    createCalculationExportData,
    getCalculationExportFilename,
    serializeCalculationCsv,
    serializeCalculationJson,
} from '@/lib/calculationExport';
import {calculateHouseholdSummary, type SharingMethod} from '@/lib/calculation';
import {downloadFile} from '@/lib/downloadFile';
import AssetFormationSummary from './AssetFormationSummary';
import {useHouseholdData} from './HouseholdDataProvider';

const formatCurrency = (amount: number) => `${amount.toLocaleString('ja-JP')}円`;
const getAmountColorClass = (amount: number) =>
    amount < 0 ? 'text-red-600 dark:text-red-400' : 'text-gray-900 dark:text-gray-100';

export default function Calculator() {
    const [sharingMethod, setSharingMethod] = useState<SharingMethod>('equal_split');
    const {
        husbandIncome,
        setHusbandIncome,
        wifeIncome,
        setWifeIncome,
        budgetItems: editableBudgetItems,
        setBudgetItems: setEditableBudgetItems,
    } = useHouseholdData();
    const totalBudget = editableBudgetItems.reduce((sum, item) => sum + item.amount, 0);

    const handleBudgetAmountChange = (index: number, value: string) => {
        const amount = Math.max(0, Number(value) || 0);
        setEditableBudgetItems((currentItems) => currentItems.map((item, itemIndex) =>
            itemIndex === index ? {...item, amount} : item,
        ));
    };

    const summary = useMemo(() => calculateHouseholdSummary({
        husbandIncome,
        wifeIncome,
        totalBudget,
        sharingMethod,
    }), [husbandIncome, sharingMethod, totalBudget, wifeIncome]);
    const exportData = useMemo(() => createCalculationExportData(summary, editableBudgetItems), [
        editableBudgetItems,
        summary,
    ]);

    const handleCsvDownload = () => {
        downloadFile({
            fileName: getCalculationExportFilename('csv'),
            content: serializeCalculationCsv(exportData),
            mimeType: 'text/csv;charset=utf-8',
        });
    };

    const handleJsonDownload = () => {
        downloadFile({
            fileName: getCalculationExportFilename('json'),
            content: serializeCalculationJson(exportData),
            mimeType: 'application/json;charset=utf-8',
        });
    };

    return (
        <div className="max-w-3xl mx-auto p-4 md:p-8">
            <div className="space-y-6">
                <section className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
                    <h2 className="text-xl font-semibold mb-4">手取り月収</h2>
                    <div className="grid md:grid-cols-2 gap-4">
                        <label className="flex flex-col gap-2">
                            <span className="text-sm text-gray-600 dark:text-gray-300">夫</span>
                            <input
                                type="number"
                                min={0}
                                value={husbandIncome}
                                onChange={(event) => setHusbandIncome(Math.max(0, Number(event.target.value)))}
                                className="border border-gray-300 dark:border-gray-600 rounded px-3 py-2 bg-white dark:bg-gray-900"
                            />
                        </label>
                        <label className="flex flex-col gap-2">
                            <span className="text-sm text-gray-600 dark:text-gray-300">妻</span>
                            <input
                                type="number"
                                min={0}
                                value={wifeIncome}
                                onChange={(event) => setWifeIncome(Math.max(0, Number(event.target.value)))}
                                className="border border-gray-300 dark:border-gray-600 rounded px-3 py-2 bg-white dark:bg-gray-900"
                            />
                        </label>
                    </div>
                </section>

                <AssetFormationSummary husbandIncome={husbandIncome} wifeIncome={wifeIncome}/>

                <section className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
                    <h2 className="text-xl font-semibold mb-4">共通予算</h2>
                    <ul className="space-y-2 mb-4">
                        {editableBudgetItems.map((item, index) => (
                            <li key={`${item.category}-${item.item}`} className="flex items-center justify-between gap-4">
                                <span>{item.item}</span>
                                <label className="flex items-center gap-2">
                                    <input
                                        type="number"
                                        min={0}
                                        step={1}
                                        value={item.amount}
                                        onChange={(event) => handleBudgetAmountChange(index, event.target.value)}
                                        aria-label={`${item.item}の予算`}
                                        className="w-32 border border-gray-300 dark:border-gray-600 rounded px-3 py-2 text-right bg-white dark:bg-gray-900"
                                    />
                                    <span>円</span>
                                </label>
                            </li>
                        ))}
                    </ul>
                    <div className="border-t pt-3 font-semibold flex justify-between">
                        <span>合計</span>
                        <span className={getAmountColorClass(totalBudget)}>{formatCurrency(totalBudget)}</span>
                    </div>
                </section>

                <section className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
                    <fieldset>
                        <legend className="mb-3 text-xl font-semibold">負担方法</legend>
                        <div className="flex flex-wrap gap-3">
                            {([
                                ['income_ratio', '収入割合'],
                                ['equal_split', '完全折半'],
                            ] as const).map(([method, label]) => (
                                <label
                                    key={method}
                                    className={`flex cursor-pointer items-center gap-2 rounded-lg border px-4 py-3 ${
                                        sharingMethod === method
                                            ? 'border-blue-600 bg-blue-50 text-blue-900 dark:bg-blue-950/40 dark:text-blue-100'
                                            : 'border-gray-300 dark:border-gray-600'
                                    }`}
                                >
                                    <input
                                        type="radio"
                                        name="sharingMethod"
                                        value={method}
                                        checked={sharingMethod === method}
                                        onChange={() => setSharingMethod(method)}
                                        className="accent-blue-600"
                                    />
                                    <span>{label}</span>
                                </label>
                            ))}
                        </div>
                        <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">
                            {sharingMethod === 'equal_split'
                                ? '共通予算を半分ずつ負担します。予算が奇数円の場合は夫が1円多く負担します。'
                                : '資産形成分を控除した後の収入割合で負担額を計算します。'}
                        </p>
                        {sharingMethod === 'equal_split' && summary.totalAvailableIncome === 0 && (
                            <p className="mt-2 text-sm text-amber-700 dark:text-amber-300">
                                負担計算対象収入が0円のため、支出後の残額はマイナスになります。
                            </p>
                        )}
                    </fieldset>
                </section>

                <section className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
                    <h2 className="text-xl font-semibold mb-4">
                        計算結果（{sharingMethod === 'equal_split' ? '完全折半' : '収入割合'}）
                    </h2>
                    <div className="grid md:grid-cols-2 gap-4">
                        <div className="rounded-lg border border-gray-200 dark:border-gray-700 p-4">
                            <h3 className="font-medium mb-2">夫</h3>
                            <p>負担割合：{(summary.husbandRatio * 100).toFixed(1)}%</p>
                            <p>支出：<span className={getAmountColorClass(summary.husbandContribution)}>{formatCurrency(summary.husbandContribution)}</span></p>
                        </div>
                        <div className="rounded-lg border border-gray-200 dark:border-gray-700 p-4">
                            <h3 className="font-medium mb-2">妻</h3>
                            <p>負担割合：{(summary.wifeRatio * 100).toFixed(1)}%</p>
                            <p>支出：<span className={getAmountColorClass(summary.wifeContribution)}>{formatCurrency(summary.wifeContribution)}</span></p>
                        </div>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-3">
                        <button
                            type="button"
                            onClick={handleCsvDownload}
                            className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                        >
                            CSVをダウンロード
                        </button>
                        <button
                            type="button"
                            onClick={handleJsonDownload}
                            className="rounded border border-blue-600 px-4 py-2 text-blue-700 hover:bg-blue-50 dark:text-blue-300 dark:hover:bg-gray-700"
                        >
                            JSONをダウンロード
                        </button>
                    </div>
                </section>

                <section className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
                    <h2 className="text-xl font-semibold mb-4">収支</h2>
                    <div className="grid md:grid-cols-2 gap-4">
                        <div className="rounded-lg border border-gray-200 dark:border-gray-700 p-4">
                            <h3 className="font-medium mb-2">夫</h3>
                            <p>資産形成分控除後の収入 - 支出：<span className={getAmountColorClass(summary.husbandRemaining)}>{formatCurrency(summary.husbandRemaining)}</span></p>
                        </div>
                        <div className="rounded-lg border border-gray-200 dark:border-gray-700 p-4">
                            <h3 className="font-medium mb-2">妻</h3>
                            <p>資産形成分控除後の収入 - 支出：<span className={getAmountColorClass(summary.wifeRemaining)}>{formatCurrency(summary.wifeRemaining)}</span></p>
                        </div>
                    </div>
                    <div className="border-t mt-4 pt-4 font-semibold flex justify-between">
                        <span>合計</span>
                        <span className={getAmountColorClass(summary.totalRemaining)}>{formatCurrency(summary.totalRemaining)}</span>
                    </div>
                </section>
            </div>
        </div>
    );
}
