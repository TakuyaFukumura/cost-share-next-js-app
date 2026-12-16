import type {Metadata} from 'next';
import ExplanationArticle from '../components/ExplanationArticle';

export const metadata: Metadata = {
    title: '電気料金の内訳と電力プランの比べ方 | 家計負担割合計算アプリ',
    description: '電気料金の内訳や、家庭に合う電力プランの比べ方を解説します。',
};

export default function ElectricityExplanationPage() {
    return (
        <ExplanationArticle title="電気料金の内訳と電力プランの比べ方">
            <p className="mb-8 leading-7 text-gray-700 dark:text-gray-300">
                電気料金は、使った電力量だけでなく、契約内容や燃料価格などによっても変わります。
                月額の安さだけで判断せず、検針票や請求明細を見ながら料金の内訳と家庭での使い方を確認しましょう。
            </p>

            <section className="mb-8">
                <h2 className="mb-3 text-xl font-bold text-gray-900 dark:text-gray-100">
                    電気料金の主な内訳
                </h2>
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[34rem] text-left text-sm text-gray-700 dark:text-gray-300">
                        <caption className="sr-only">電気料金の主な内訳</caption>
                        <thead>
                            <tr className="border-b border-gray-200 dark:border-gray-700">
                                <th className="px-3 py-2 font-semibold">項目</th>
                                <th className="px-3 py-2 font-semibold">確認するポイント</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-b border-gray-100 dark:border-gray-700">
                                <th scope="row" className="px-3 py-3 font-semibold">基本料金・最低料金</th>
                                <td className="px-3 py-3">契約アンペアなどに応じて決まる料金です。料金プランによっては設定がありません。</td>
                            </tr>
                            <tr className="border-b border-gray-100 dark:border-gray-700">
                                <th scope="row" className="px-3 py-3 font-semibold">電力量料金</th>
                                <td className="px-3 py-3">使用量に応じた料金です。使用量の段階や時間帯によって単価が変わるプランがあります。</td>
                            </tr>
                            <tr className="border-b border-gray-100 dark:border-gray-700">
                                <th scope="row" className="px-3 py-3 font-semibold">燃料費調整額</th>
                                <td className="px-3 py-3">発電に使う燃料価格などの変動を反映する料金です。条件によって加算にも減算にもなります。</td>
                            </tr>
                            <tr>
                                <th scope="row" className="px-3 py-3 font-semibold">再生可能エネルギー発電促進賦課金</th>
                                <td className="px-3 py-3">制度に基づき、使用電力量に応じて請求される料金です。単価は年度ごとに確認します。</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <p className="mt-4 leading-7 text-gray-700 dark:text-gray-300">
                    実際の表示項目や計算方法は、電力会社や契約プランによって異なります。
                    最新の単価や請求額は、契約先の案内と毎月の明細で確認してください。
                </p>
            </section>

            <section className="mb-8">
                <h2 className="mb-3 text-xl font-bold text-gray-900 dark:text-gray-100">
                    電力プランを比べるときのポイント
                </h2>
                <ul className="list-disc space-y-3 pl-6 leading-7 text-gray-700 dark:text-gray-300">
                    <li>
                        直近1年分の使用量をもとに、季節ごとの電気料金を試算します。
                        夏・冬は冷暖房の使用で、ほかの季節と使用量が大きく異なることがあります。
                    </li>
                    <li>
                        基本料金だけでなく、電力量料金の段階、燃料費調整額、賦課金を含めて比べます。
                        同じ使用量と契約条件で比較すると、プラン間の差が分かりやすくなります。
                    </li>
                    <li>
                        契約アンペアや時間帯別の料金が、家庭の使い方に合っているか確認します。
                        一度に多くの家電を使う家庭では、契約容量を下げる前にブレーカーが落ちるリスクも考えます。
                    </li>
                    <li>
                        割引の適用期間、解約条件、支払い方法、セット契約の条件も確認します。
                        表示された単価だけでなく、契約期間全体で支払う金額を比べましょう。
                    </li>
                </ul>
            </section>

            <section className="mb-8">
                <h2 className="mb-3 text-xl font-bold text-gray-900 dark:text-gray-100">
                    東京都の主な電力プランを比べる例
                </h2>
                <p className="mb-4 leading-7 text-gray-700 dark:text-gray-300">
                    2026年12月17日に確認した各社の公式料金表をもとに、30A・月260kWhで比較します。
                    下表の金額は税込の基本料金と電力量料金の合計で、燃料費調整額、再生可能エネルギー発電促進賦課金、
                    セット割引・ポイント還元は含みません。実際の請求額や順位とは異なる場合があります。
                </p>
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[64rem] text-left text-sm text-gray-700 dark:text-gray-300">
                        <caption className="sr-only">
                            東京都の一般家庭向け電力プランを30A・月260kWhで比較
                        </caption>
                        <thead>
                            <tr className="border-b border-gray-200 dark:border-gray-700">
                                <th className="px-3 py-2 font-semibold">プラン</th>
                                <th className="px-3 py-2 text-right font-semibold">30A基本料金</th>
                                <th className="px-3 py-2 font-semibold">電力量料金単価</th>
                                <th className="px-3 py-2 text-right font-semibold">260kWhの比較額</th>
                                <th className="px-3 py-2 font-semibold">特徴・確認点</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-b border-gray-100 dark:border-gray-700">
                                <th scope="row" className="px-3 py-3 font-semibold">
                                    <a
                                        href="https://www.tepco.co.jp/ep/private/plan/old01.html"
                                        target="_blank"
                                        rel="noreferrer"
                                        className="text-blue-700 underline underline-offset-4 dark:text-blue-300"
                                    >
                                        東京電力EP 従量電灯B
                                    </a>
                                </th>
                                <td className="px-3 py-3 text-right">1,176.18円</td>
                                <td className="px-3 py-3">29.85 / 36.45 / 40.54円/kWh</td>
                                <td className="px-3 py-3 text-right">約9,861円</td>
                                <td className="px-3 py-3">地域の基準として比べやすい従来型の段階料金です。</td>
                            </tr>
                            <tr className="border-b border-gray-100 dark:border-gray-700">
                                <th scope="row" className="px-3 py-3 font-semibold">
                                    <a
                                        href="https://home.tokyo-gas.co.jp/gas_power/plan/power/menu_basic.html"
                                        target="_blank"
                                        rel="noreferrer"
                                        className="text-blue-700 underline underline-offset-4 dark:text-blue-300"
                                    >
                                        東京ガス 基本プラン
                                    </a>
                                </th>
                                <td className="px-3 py-3 text-right">1,176.15円</td>
                                <td className="px-3 py-3">29.75 / 35.74 / 39.55円/kWh</td>
                                <td className="px-3 py-3 text-right">約9,750円</td>
                                <td className="px-3 py-3">
                                    条件を満たせば都市ガスとのセット割が適用されます。燃料費調整額に上限はありません。
                                </td>
                            </tr>
                            <tr className="border-b border-gray-100 dark:border-gray-700">
                                <th scope="row" className="px-3 py-3 font-semibold">
                                    <a
                                        href="https://www.cdedirect.co.jp/plan/denki/basic_denki/"
                                        target="_blank"
                                        rel="noreferrer"
                                        className="text-blue-700 underline underline-offset-4 dark:text-blue-300"
                                    >
                                        CDエナジー ベーシックでんきB
                                    </a>
                                </th>
                                <td className="px-3 py-3 text-right">1,069.14円</td>
                                <td className="px-3 py-3">29.90 / 35.59 / 36.50円/kWh</td>
                                <td className="px-3 py-3 text-right">約9,640円</td>
                                <td className="px-3 py-3">
                                    301kWh以上の段階単価が異なります。燃料費調整額に上限はありません。
                                </td>
                            </tr>
                            <tr className="border-b border-gray-100 dark:border-gray-700">
                                <th scope="row" className="px-3 py-3 font-semibold">
                                    <a
                                        href="https://enhikari.jp/document/enhikaridenkikaitei20260904.pdf"
                                        target="_blank"
                                        rel="noreferrer"
                                        className="text-blue-700 underline underline-offset-4 dark:text-blue-300"
                                    >
                                        enひかり電気（2026年12月分）
                                    </a>
                                </th>
                                <td className="px-3 py-3 text-right">390円（60Aまで）</td>
                                <td className="px-3 py-3">一律30.5円/kWh</td>
                                <td className="px-3 py-3 text-right">約8,320円</td>
                                <td className="px-3 py-3">
                                    <a
                                        href="https://enhikari.jp/denki.html"
                                        target="_blank"
                                        rel="noreferrer"
                                        className="text-blue-700 underline underline-offset-4 dark:text-blue-300"
                                    >
                                        enひかり契約者向け・燃料費調整なし
                                    </a>。
                                    <a
                                        href="https://enhikari.jp/document/enhikaridenkikaitei20261204.pdf"
                                        target="_blank"
                                        rel="noreferrer"
                                        className="ml-1 text-blue-700 underline underline-offset-4 dark:text-blue-300"
                                    >
                                        2027年1月検針分から36.1円/kWhに改定予定
                                    </a>
                                </td>
                            </tr>
                            <tr>
                                <th scope="row" className="px-3 py-3 font-semibold">
                                    <a
                                        href="https://looop-denki.com/pr/smarttimeone/"
                                        target="_blank"
                                        rel="noreferrer"
                                        className="text-blue-700 underline underline-offset-4 dark:text-blue-300"
                                    >
                                        Looopでんき スマートタイムONE
                                    </a>
                                </th>
                                <td className="px-3 py-3 text-right">固定基本料金なし・制度対応費あり</td>
                                <td className="px-3 py-3">市場価格に連動し、30分ごとに変動</td>
                                <td className="px-3 py-3 text-right">一律試算なし</td>
                                <td className="px-3 py-3">
                                    安い時間帯へ使用を移せる人向けです。市場価格の変動を受けるため、使用時間ごとの試算が必要です。
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <p className="mt-4 leading-7 text-gray-700 dark:text-gray-300">
                    東京電力EP・東京ガス・CDエナジーは、120kWhまでの単価と残り140kWhの単価に基本料金を加算し、
                    enひかり電気は一律の電力量単価に基本料金を加えて算出しています。いずれも1円未満を四捨五入しています。
                    使用量に応じて段階単価が変わり、燃料費調整額や割引の条件も異なるため、この金額だけで最終的な安さは判断できません。
                    enひかり電気は2026年12月分の単価で計算しており、2027年1月検針分からの改定後は同じ条件で約9,776円です（政府支援による値引き前）。
                    東京電力EPとCDエナジーは2026年11月1日以降、東京ガスは2026年12月1日以降の料金表を使っています。
                    契約前に各社の最新料金表と自宅の使用実績で再試算してください。
                </p>
            </section>

            <section className="mb-8 rounded-xl bg-amber-50 p-5 dark:bg-amber-950/40">
                <h2 className="mb-3 text-xl font-bold text-gray-900 dark:text-gray-100">注意点</h2>
                <p className="leading-7 text-gray-700 dark:text-gray-300">
                    電気料金は地域、契約内容、使用量、料金改定などによって変わります。
                    他の家庭の請求額や古い料金例をそのまま目安にせず、自宅の明細と契約先の最新情報を確認してください。
                    プラン変更を検討するときは、現在の契約の解約条件や新しい契約の適用条件も確認しましょう。
                </p>
            </section>
        </ExplanationArticle>
    );
}
