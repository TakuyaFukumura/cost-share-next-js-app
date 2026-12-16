import type {Metadata} from 'next';
import ExplanationArticle from '../components/ExplanationArticle';

export const metadata: Metadata = {
    title: 'ガス料金の内訳とガスプランの比べ方 | 家計負担割合計算アプリ',
    description: 'ガス料金の内訳や、家庭に合うガスプランの比べ方を解説します。東京都の主な都市ガス料金も比較します。',
};

export default function GasExplanationPage() {
    return (
        <ExplanationArticle title="ガス料金の内訳とガスプランの比べ方">
            <p className="mb-8 leading-7 text-gray-700 dark:text-gray-300">
                ガス料金は、ガスの使用量だけでなく、契約プランや原料価格によっても変わります。
                請求額を比べるときは、使用量と対象月を揃え、料金の内訳や割引条件も確認しましょう。
            </p>

            <section className="mb-8">
                <h2 className="mb-3 text-xl font-bold text-gray-900 dark:text-gray-100">
                    ガス料金の主な内訳
                </h2>
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[34rem] text-left text-sm text-gray-700 dark:text-gray-300">
                        <caption className="sr-only">ガス料金の主な内訳</caption>
                        <thead>
                            <tr className="border-b border-gray-200 dark:border-gray-700">
                                <th className="px-3 py-2 font-semibold">項目</th>
                                <th className="px-3 py-2 font-semibold">確認するポイント</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-b border-gray-100 dark:border-gray-700">
                                <th scope="row" className="px-3 py-3 font-semibold">基本料金</th>
                                <td className="px-3 py-3">使用量にかかわらず、契約や使用量の区分に応じてかかる料金です。</td>
                            </tr>
                            <tr className="border-b border-gray-100 dark:border-gray-700">
                                <th scope="row" className="px-3 py-3 font-semibold">従量料金</th>
                                <td className="px-3 py-3">ガスの使用量に単位料金を掛けて計算します。使用量の区分で単位料金が変わることがあります。</td>
                            </tr>
                            <tr className="border-b border-gray-100 dark:border-gray-700">
                                <th scope="row" className="px-3 py-3 font-semibold">原料費調整額</th>
                                <td className="px-3 py-3">
                                    LNGなどの原料価格の変動を単位料金に反映します。調整額や計算方法は会社ごとに異なり、月ごとに変わります。
                                </td>
                            </tr>
                            <tr>
                                <th scope="row" className="px-3 py-3 font-semibold">割引・支援</th>
                                <td className="px-3 py-3">
                                    電気とのセット割引や、期間限定の公的支援が適用される場合があります。対象条件と適用期間を確認します。
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <p className="mt-4 leading-7 text-gray-700 dark:text-gray-300">
                    多くの都市ガス料金は「基本料金＋単位料金×使用量」で計算されます。
                    原料費調整額や割引、端数処理を含む実際の請求額は、契約先の最新料金表と検針票で確認してください。
                </p>
            </section>

            <section className="mb-8">
                <h2 className="mb-3 text-xl font-bold text-gray-900 dark:text-gray-100">
                    ガスプランを比べるときのポイント
                </h2>
                <ul className="list-disc space-y-3 pl-6 leading-7 text-gray-700 dark:text-gray-300">
                    <li>
                        直近1年分の使用量を確認します。給湯や暖房の使い方により、冬は夏より使用量が増えることがあります。
                    </li>
                    <li>
                        基本料金だけでなく、使用量区分ごとの単位料金と原料費調整額を含めて試算します。
                        料金表の基準単位料金だけでは、毎月の請求額を比べられません。
                    </li>
                    <li>
                        セット割引、ポイント還元、解約条件、支払い条件を確認します。
                        割引後の金額だけでなく、適用条件や割引が終わった後の料金も比べましょう。
                    </li>
                    <li>
                        現在の設備と住まいで契約できるかを確認します。集合住宅では建物のガス設備や管理規約の都合で選べる会社が限られることがあります。
                    </li>
                </ul>
            </section>

            <section className="mb-8">
                <h2 className="mb-3 text-xl font-bold text-gray-900 dark:text-gray-100">
                    東京都の主な都市ガスプランを比べる例
                </h2>
                <p className="mb-4 leading-7 text-gray-700 dark:text-gray-300">
                    <a
                        href="https://home.tokyo-gas.co.jp/column/gas_power/0140"
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-700 underline underline-offset-4 dark:text-blue-300"
                    >
                        東京ガスの使用量目安
                    </a>
                    にある集合住宅・2人暮らしの例を参考に、月30m³で比較します。
                    金額は税込の基本料金と基準単位料金による試算で、原料費調整額、割引、公的支援は含みません。
                    料金表と原料費調整の基準が会社ごとに異なるため、実際の請求額や順位を示すものではありません。
                </p>
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[54rem] text-left text-sm text-gray-700 dark:text-gray-300">
                        <caption className="sr-only">
                            東京都の都市ガスプランを月30立方メートルで比較した基本料金と基準単位料金の試算
                        </caption>
                        <thead>
                            <tr className="border-b border-gray-200 dark:border-gray-700">
                                <th className="px-3 py-2 font-semibold">プラン</th>
                                <th className="px-3 py-2 text-right font-semibold">基本料金</th>
                                <th className="px-3 py-2 text-right font-semibold">基準単位料金</th>
                                <th className="px-3 py-2 text-right font-semibold">30m³の比較額</th>
                                <th className="px-3 py-2 font-semibold">特徴・確認点</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-b border-gray-100 dark:border-gray-700">
                                <th scope="row" className="px-3 py-3 font-semibold">
                                    <a
                                        href="https://home.tokyo-gas.co.jp/gas_power/plan/gas/basic.html"
                                        target="_blank"
                                        rel="noreferrer"
                                        className="text-blue-700 underline underline-offset-4 dark:text-blue-300"
                                    >
                                        東京ガス 一般料金
                                    </a>
                                </th>
                                <td className="px-3 py-3 text-right">1,206.00円</td>
                                <td className="px-3 py-3 text-right">155.96円/m³</td>
                                <td className="px-3 py-3 text-right">約5,884円</td>
                                <td className="px-3 py-3">
                                    <a
                                        href="https://www.tokyo-gas.co.jp/news/press/20261029-03_01.pdf"
                                        target="_blank"
                                        rel="noreferrer"
                                        className="text-blue-700 underline underline-offset-4 dark:text-blue-300"
                                    >
                                        2026年10月実施の約款による料金表
                                    </a>
                                    を参照しています。
                                </td>
                            </tr>
                            <tr className="border-b border-gray-100 dark:border-gray-700">
                                <th scope="row" className="px-3 py-3 font-semibold">
                                    <a
                                        href="https://www.cdedirect.co.jp/plan/gas/basic_gas/"
                                        target="_blank"
                                        rel="noreferrer"
                                        className="text-blue-700 underline underline-offset-4 dark:text-blue-300"
                                    >
                                        CDエナジー ベーシックガス
                                    </a>
                                </th>
                                <td className="px-3 py-3 text-right">1,022.38円</td>
                                <td className="px-3 py-3 text-right">126.42円/m³</td>
                                <td className="px-3 py-3 text-right">約4,814円</td>
                                <td className="px-3 py-3">
                                    <a
                                        href="https://www.cdedirect.co.jp/assets/pdf/agreement/gas/gencho_202612.pdf"
                                        target="_blank"
                                        rel="noreferrer"
                                        className="text-blue-700 underline underline-offset-4 dark:text-blue-300"
                                    >
                                        2026年12月分の料金表
                                    </a>
                                    に基準単位料金と調整後単位料金が掲載されています。
                                </td>
                            </tr>
                            <tr>
                                <th scope="row" className="px-3 py-3 font-semibold">
                                    <a
                                        href="https://www.eneos-power.co.jp/gas/contract/pdf/plan_hyojyun_20261101.pdf"
                                        target="_blank"
                                        rel="noreferrer"
                                        className="text-blue-700 underline underline-offset-4 dark:text-blue-300"
                                    >
                                        ENEOS都市ガス 標準プラン
                                    </a>
                                </th>
                                <td className="px-3 py-3 text-right">1,172.35円</td>
                                <td className="px-3 py-3 text-right">151.92円/m³</td>
                                <td className="px-3 py-3 text-right">約5,729円</td>
                                <td className="px-3 py-3">原料費調整額と契約条件を含めて確認が必要です。</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <p className="mt-4 leading-7 text-gray-700 dark:text-gray-300">
                    比較額は各社の21〜80m³区分（一部は20m³超の区分）を使い、
                    「基本料金＋基準単位料金×30m³」で計算して1円未満を切り捨てています。
                    月30m³は使用量の一例であり、季節や給湯・暖房の使い方で変わります。
                    原料費調整後の単位料金は会社ごとに異なり、月ごとに変動するため、契約前に同じ月・同じ使用量で再試算してください。
                </p>
            </section>

            <section className="mb-8">
                <h2 className="mb-3 text-xl font-bold text-gray-900 dark:text-gray-100">
                    都市ガスとLPガスの違い
                </h2>
                <p className="leading-7 text-gray-700 dark:text-gray-300">
                    都市ガスは導管を通じて供給され、LPガスは建物のボンベなどから供給されます。
                    料金体系や設備、契約先の選び方が異なるため、都市ガス向けの比較額をLPガスの契約に当てはめることはできません。
                    賃貸住宅では、まず検針票や建物の案内で自宅の供給方式を確認しましょう。
                </p>
            </section>

            <section className="mb-8 rounded-xl bg-amber-50 p-5 dark:bg-amber-950/40">
                <h2 className="mb-3 text-xl font-bold text-gray-900 dark:text-gray-100">注意点</h2>
                <p className="leading-7 text-gray-700 dark:text-gray-300">
                    ガス料金は供給エリア、使用量、契約プラン、原料価格、料金改定などによって変わります。
                    比較例は特定の条件での目安です。集合住宅での切り替え可否を含め、契約前に各社の最新情報と管理会社の案内を確認してください。
                </p>
            </section>
        </ExplanationArticle>
    );
}
