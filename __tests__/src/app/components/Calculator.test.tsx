import React from 'react';
import {fireEvent, render, screen} from '@testing-library/react';
import {downloadFile} from '@/lib/downloadFile';
import Calculator from '@/app/components/Calculator';
import {HouseholdDataProvider} from '@/app/components/HouseholdDataProvider';

jest.mock('@/lib/downloadFile', () => ({
    downloadFile: jest.fn(),
}));

const hasTextContent = (text: string) => (_: string, element: Element | null) => element?.textContent === text;
const mockDownloadFile = jest.mocked(downloadFile);

describe('Calculator', () => {
    const props = {
        budgetItems: [
            {category: 'fixed_cost', item: '家賃', amount: 150000, isActive: true},
            {category: 'investment', item: '共通貯金', amount: 30000, isActive: true},
        ],
        husbandIncomeDefault: 230000,
        wifeIncomeDefault: 200000,
    };

    const renderCalculator = (overrides: Partial<typeof props> = {}) => {
        const calculatorProps = {...props, ...overrides};
        return render(
            <HouseholdDataProvider
                husbandIncomeDefault={calculatorProps.husbandIncomeDefault}
                wifeIncomeDefault={calculatorProps.wifeIncomeDefault}
                budgetItemsDefault={calculatorProps.budgetItems}
            >
                <Calculator/>
            </HouseholdDataProvider>,
        );
    };

    beforeEach(() => {
        mockDownloadFile.mockClear();
    });

    it('初期値は完全折半で負担割合と支出を表示する', () => {
        renderCalculator();

        expect(screen.getByDisplayValue('230000')).toBeInTheDocument();
        expect(screen.getByLabelText('家賃の予算')).toHaveValue(150000);
        expect(screen.getByRole('radio', {name: '完全折半'})).toBeChecked();
        expect(screen.getByRole('heading', {name: '計算結果（完全折半）'})).toBeInTheDocument();
        expect(screen.getAllByText('負担割合：50.0%')).toHaveLength(2);
        expect(screen.getAllByText(hasTextContent('支出：90,000円'))).toHaveLength(2);
        expect(screen.getByText(hasTextContent('資産形成分控除後の収入 - 支出：90,000円'))).toBeInTheDocument();
        expect(screen.getByText(hasTextContent('資産形成分控除後の収入 - 支出：60,000円'))).toBeInTheDocument();
        expect(screen.getByText(hasTextContent('150,000円'))).toBeInTheDocument();
        expect(screen.getAllByRole('heading', {level: 2}).map((heading) => heading.textContent)).toEqual([
            '手取り月収',
            '資産形成分を先取り',
            '共通予算',
            '計算結果（完全折半）',
            '収支',
        ]);
        expect(screen.getAllByText('合計')).toHaveLength(2);
        expect(screen.getByText(hasTextContent('150,000円'))).toBeInTheDocument();
    });

    it('負担方法を切り替えると計算結果が更新される', () => {
        renderCalculator();

        fireEvent.click(screen.getByRole('radio', {name: '収入割合'}));

        expect(screen.getByRole('heading', {name: '計算結果（収入割合）'})).toBeInTheDocument();
        expect(screen.getByText('負担割合：54.5%')).toBeInTheDocument();
        expect(screen.getByText(hasTextContent('支出：98,182円'))).toBeInTheDocument();
        expect(screen.getByText('負担割合：45.5%')).toBeInTheDocument();
        expect(screen.getByText(hasTextContent('支出：81,818円'))).toBeInTheDocument();
    });

    it('入力変更時に計算結果をリアルタイム更新する', () => {
        renderCalculator();

        const husbandInput = screen.getByLabelText('夫');
        const wifeInput = screen.getByLabelText('妻');

        fireEvent.change(husbandInput, {target: {value: '230000'}});
        fireEvent.change(wifeInput, {target: {value: '230000'}});

        expect(screen.getAllByText('負担割合：50.0%')).toHaveLength(2);
        expect(screen.getAllByText(hasTextContent('支出：90,000円'))).toHaveLength(2);
    });

    it('共通予算の金額変更を合計と計算結果へ反映する', () => {
        renderCalculator();

        fireEvent.change(screen.getByLabelText('家賃の予算'), {target: {value: '200000'}});

        expect(screen.getByLabelText('家賃の予算')).toHaveValue(200000);
        expect(screen.getByText(hasTextContent('230,000円'))).toBeInTheDocument();
        expect(screen.getAllByText(hasTextContent('115,000円'))).toHaveLength(2);
    });

    it('食費を含む共通予算全体を収入割合で計算する', () => {
        renderCalculator({
            budgetItems: [
                {category: 'fixed_cost', item: '食費', amount: 50000, isActive: true},
                {category: 'fixed_cost', item: '家賃', amount: 150000, isActive: true},
            ],
        });
        fireEvent.click(screen.getByRole('radio', {name: '収入割合'}));

        expect(screen.queryByText('食費負担割合')).not.toBeInTheDocument();
        expect(screen.queryByRole('checkbox', {name: '食費負担割合を個別に設定'})).not.toBeInTheDocument();
        expect(screen.getByText(hasTextContent('支出：109,091円'))).toBeInTheDocument();
        expect(screen.getByText(hasTextContent('支出：90,909円'))).toBeInTheDocument();
    });

    it('端数丸めが発生しても支出合計が予算合計と一致する', () => {
        renderCalculator({
            budgetItems: [{category: 'other', item: 'テスト', amount: 1, isActive: true}],
            husbandIncomeDefault: 50001,
            wifeIncomeDefault: 50001,
        });

        expect(screen.getByText(hasTextContent('支出：1円'))).toBeInTheDocument();
        expect(screen.getByText(hasTextContent('支出：0円'))).toBeInTheDocument();
    });

    it('手取りが資産形成額以下の場合は負担計算対象収入を0円にする', () => {
        renderCalculator({
            budgetItems: [{category: 'other', item: '共通費', amount: 30000, isActive: true}],
            husbandIncomeDefault: 40000,
            wifeIncomeDefault: 90000,
        });
        fireEvent.click(screen.getByRole('radio', {name: '収入割合'}));

        expect(screen.getByText('負担割合：0.0%')).toBeInTheDocument();
        expect(screen.getByText('負担割合：100.0%')).toBeInTheDocument();
        expect(screen.getByText(hasTextContent('支出：0円'))).toBeInTheDocument();
        expect(screen.getByText(hasTextContent('支出：30,000円'))).toBeInTheDocument();
        expect(screen.getByText(hasTextContent('資産形成分控除後の収入 - 支出：10,000円'))).toBeInTheDocument();
    });

    it('CSVとJSONを別々に最新の入力状態でダウンロードする', () => {
        renderCalculator();

        fireEvent.change(screen.getByLabelText('夫'), {target: {value: '240000'}});
        fireEvent.change(screen.getByLabelText('家賃の予算'), {target: {value: '200000'}});

        fireEvent.click(screen.getByRole('button', {name: 'CSVをダウンロード'}));

        expect(mockDownloadFile).toHaveBeenLastCalledWith(expect.objectContaining({
            fileName: expect.stringMatching(/\.csv$/),
            mimeType: 'text/csv;charset=utf-8',
        }));
        const csvContent = mockDownloadFile.mock.calls.at(-1)?.[0].content ?? '';
        expect(csvContent).toContain('計算結果,負担方法,,,完全折半');
        expect(csvContent).toContain('計算結果,手取り月収（円）,240000,200000,440000');

        fireEvent.click(screen.getByRole('button', {name: 'JSONをダウンロード'}));

        const jsonCall = mockDownloadFile.mock.calls.at(-1)?.[0];
        expect(jsonCall?.fileName).toMatch(/\.json$/);
        expect(jsonCall?.mimeType).toBe('application/json;charset=utf-8');
        expect(JSON.parse(jsonCall?.content ?? '{}')).toMatchObject({
            income: {husband: 240000, wife: 200000, total: 440000},
            sharingMethod: 'equal_split',
            budgetTotal: 230000,
            budgetItems: [
                {category: 'fixed_cost', item: '家賃', amount: 200000},
                {category: 'investment', item: '共通貯金', amount: 30000},
            ],
        });
        expect(mockDownloadFile).toHaveBeenCalledTimes(2);
    });

    it('ダウンロードに選択した負担方法を反映する', () => {
        renderCalculator();
        fireEvent.click(screen.getByRole('radio', {name: '収入割合'}));
        fireEvent.click(screen.getByRole('button', {name: 'JSONをダウンロード'}));

        const jsonCall = mockDownloadFile.mock.calls.at(-1)?.[0];
        expect(JSON.parse(jsonCall?.content ?? '{}').sharingMethod).toBe('income_ratio');

        fireEvent.click(screen.getByRole('button', {name: 'CSVをダウンロード'}));
        expect(mockDownloadFile.mock.calls.at(-1)?.[0].content)
            .toContain('計算結果,負担方法,,,収入割合');
    });
});
