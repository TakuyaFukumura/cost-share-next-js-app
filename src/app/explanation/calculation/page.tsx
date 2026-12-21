import type {Metadata} from 'next';
import type {ReactNode} from 'react';
import ExplanationArticle from '../components/ExplanationArticle';

export const metadata: Metadata = {
    title: '計算のしくみ | 家計負担割合計算アプリ',
    description: '収入と共通予算から家計負担割合や支出を求める計算の流れを図解します。',
};

function FlowNode({title, children}: Readonly<{title: string; children: ReactNode}>) {
    return (
        <section className="rounded-xl border border-blue-200 bg-blue-50 p-5 dark:border-blue-900
            dark:bg-blue-950/40">
            <h2 className="mb-2 text-lg font-bold text-gray-900 dark:text-gray-100">{title}</h2>
            <div className="leading-7 text-gray-700 dark:text-gray-300">{children}</div>
        </section>
    );
}

function FlowConnector() {
    return (
        <div aria-hidden="true" className="py-1 text-center text-2xl font-semibold text-blue-700 dark:text-blue-300">
            ↓
        </div>
    );
}

export default function CalculationExplanationPage() {
    return (
        <ExplanationArticle title="計算のしくみ">
            <section aria-labelledby="calculation-flow-title">
                <h2 id="calculation-flow-title" className="sr-only">家計負担割合の計算フロー</h2>
                <div className="space-y-2">
                    <FlowNode title="入力">
                        夫・妻の手取り月収と共通予算を入力します。
                    </FlowNode>

                    <FlowConnector/>

                    <FlowNode title="負担方法を選択">
                        「収入割合」または「完全折半」を選択します。初期値は「完全折半」で、ページを離れるか再読み込みすると初期値に戻ります。
                    </FlowNode>

                    <FlowConnector/>

                    <FlowNode title="資産形成分を先取り">
                        <p>各自の負担計算対象収入 = max(0, 手取り月収 - 50,000円)</p>
                        <p>資産形成分は各自月50,000円を上限に先取りし、共通予算には含めません。</p>
                    </FlowNode>

                    <FlowConnector/>

                    <FlowNode title="収入割合の場合">
                        <p>合計負担計算対象収入 = 夫 + 妻の負担計算対象収入</p>
                        <p>各自の負担割合 = 各自の負担計算対象収入 ÷ 合計負担計算対象収入</p>
                        <p>夫の支出 = round(共通予算合計 × 夫の負担割合)</p>
                        <p>妻の支出 = 共通予算合計 - 夫の支出</p>
                    </FlowNode>

                    <FlowConnector/>

                    <FlowNode title="完全折半の場合">
                        <p>夫・妻の負担割合 = 50%</p>
                        <p>夫の支出 = ceil(共通予算合計 ÷ 2)</p>
                        <p>妻の支出 = 共通予算合計 - 夫の支出</p>
                        <p className="mt-2">予算が奇数円の場合は夫が1円多く負担します。</p>
                    </FlowNode>

                    <FlowConnector/>

                    <FlowNode title="拠出後の残額">
                        <p>各自の残額 = 各自の負担計算対象収入 - 各自の支出</p>
                        <p>世帯全体の残額 = 合計負担計算対象収入 - 共通予算合計</p>
                        <p>夫婦の支出合計は共通予算合計と一致します。</p>
                    </FlowNode>
                </div>
            </section>

            <section className="mt-6 rounded-xl bg-amber-50 p-5 dark:bg-amber-950/40">
                <h2 className="mb-2 text-lg font-bold text-gray-900 dark:text-gray-100">補足</h2>
                <ul className="list-disc space-y-2 pl-5 leading-7 text-gray-700 dark:text-gray-300">
                    <li>
                        合計負担計算対象収入が0円の場合、「収入割合」では負担割合・支出・残額をすべて0円とし、「完全折半」では予算を折半します。その場合、残額がマイナスになることがあります。
                    </li>
                    <li>
                        「お金の流れ」ページはトップページの方式選択に連動せず、収入割合で目標負担額を計算します。合計負担計算対象収入が0円の場合は負担割合を夫婦で50%ずつにします。
                    </li>
                    <li>
                        共通予算が合計負担計算対象収入を上回る場合、拠出後の残額がマイナスになることがあります。
                    </li>
                    <li>
                        CSVには「負担方法」行、JSONには `sharingMethod` として選択中の方法を記録します。
                    </li>
                </ul>
            </section>
        </ExplanationArticle>
    );
}
