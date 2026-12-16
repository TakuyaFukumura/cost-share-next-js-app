import type {Metadata} from 'next';
import ExplanationArticle from '../components/ExplanationArticle';

export const metadata: Metadata = {
    title: '水道料金の内訳と使用量の目安 | 家計負担割合計算アプリ',
    description: '水道料金と下水道料金の仕組み、使用量の見方を解説します。東京都23区の2人世帯を想定した料金例も紹介します。',
};

export default function WaterExplanationPage() {
    return (
        <ExplanationArticle title="水道料金の内訳と使用量の目安">
            <p className="mb-8 leading-7 text-gray-700 dark:text-gray-300">
                水道の請求額には、使った水の料金だけでなく、下水道の使用料も含まれることがあります。
                料金は地域や水道メーターの口径、使用量によって異なるため、検針票を見て内訳を確認しましょう。
            </p>

            <section className="mb-8">
                <h2 className="mb-3 text-xl font-bold text-gray-900 dark:text-gray-100">
                    水道料金の主な内訳
                </h2>
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[34rem] text-left text-sm text-gray-700 dark:text-gray-300">
                        <caption className="sr-only">水道料金の主な内訳</caption>
                        <thead>
                            <tr className="border-b border-gray-200 dark:border-gray-700">
                                <th className="px-3 py-2 font-semibold">項目</th>
                                <th className="px-3 py-2 font-semibold">確認するポイント</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-b border-gray-100 dark:border-gray-700">
                                <th scope="row" className="px-3 py-3 font-semibold">基本料金</th>
                                <td className="px-3 py-3">
                                    水道メーターの口径などで決まる固定部分です。使用量が少なくても発生します。
                                </td>
                            </tr>
                            <tr className="border-b border-gray-100 dark:border-gray-700">
                                <th scope="row" className="px-3 py-3 font-semibold">従量料金</th>
                                <td className="px-3 py-3">
                                    水の使用量に応じた料金です。多くの地域で使用量の段階ごとに単価が設定されています。
                                </td>
                            </tr>
                            <tr>
                                <th scope="row" className="px-3 py-3 font-semibold">下水道料金</th>
                                <td className="px-3 py-3">
                                    下水道を使用する場合にかかる料金です。水道の使用量を汚水量とみなして計算する地域があります。
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <p className="mt-4 leading-7 text-gray-700 dark:text-gray-300">
                    水道料金と下水道料金をまとめて請求する地域もあります。
                    計算方法や端数処理、下水道料金がかかる条件は自治体によって異なるため、地域の水道事業者の料金表を確認してください。
                </p>
            </section>

            <section className="mb-8">
                <h2 className="mb-3 text-xl font-bold text-gray-900 dark:text-gray-100">
                    使用量と料金を確認するときのポイント
                </h2>
                <ul className="list-disc space-y-3 pl-6 leading-7 text-gray-700 dark:text-gray-300">
                    <li>
                        請求期間と使用量を確認します。水道局によっては2か月ごとに検針・請求するため、月額と請求額を混同しないようにします。
                    </li>
                    <li>
                        水道メーターの口径を確認します。基本料金が口径で変わる場合、使用量だけを揃えても同じ金額にはなりません。
                    </li>
                    <li>
                        家族の人数だけでなく、入浴や洗濯の頻度、在宅時間でも使用量が変わります。前年同月や複数月の平均と比べると傾向をつかみやすくなります。
                    </li>
                    <li>
                        使用量が急に増えた場合は、蛇口やトイレの水漏れ、屋外の給水設備を確認し、必要に応じて水道事業者や管理会社へ相談します。
                    </li>
                </ul>
            </section>

            <section className="mb-8">
                <h2 className="mb-3 text-xl font-bold text-gray-900 dark:text-gray-100">
                    東京都23区の2人世帯の料金例
                </h2>
                <p className="mb-4 leading-7 text-gray-700 dark:text-gray-300">
                    <a
                        href="https://www.waterworks.metro.tokyo.lg.jp/faq/qa-14/"
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-700 underline underline-offset-4 dark:text-blue-300"
                    >
                        東京都水道局の令和7年度調査
                    </a>
                    では、2人世帯の月間使用量は平均14.4m³です。
                    ここでは目安として15m³に丸め、23区・メーター口径20mmの場合を試算します。
                    下水道料金も含む税込の例で、多摩地域や他の自治体、共同住宅の個別計算にはそのまま当てはまりません。
                </p>
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[42rem] text-left text-sm text-gray-700 dark:text-gray-300">
                        <caption className="sr-only">
                            東京都23区でメーター口径20ミリ、月15立方メートル使用した場合の水道・下水道料金
                        </caption>
                        <thead>
                            <tr className="border-b border-gray-200 dark:border-gray-700">
                                <th className="px-3 py-2 font-semibold">項目</th>
                                <th className="px-3 py-2 font-semibold">計算の例</th>
                                <th className="px-3 py-2 text-right font-semibold">月額の目安</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-b border-gray-100 dark:border-gray-700">
                                <th scope="row" className="px-3 py-3 font-semibold">水道料金</th>
                                <td className="px-3 py-3">
                                    （基本料金1,170円＋従量料金750円）×1.10
                                </td>
                                <td className="px-3 py-3 text-right">2,112円</td>
                            </tr>
                            <tr className="border-b border-gray-100 dark:border-gray-700">
                                <th scope="row" className="px-3 py-3 font-semibold">下水道料金</th>
                                <td className="px-3 py-3">
                                    （基本分560円＋従量分770円）×1.10
                                </td>
                                <td className="px-3 py-3 text-right">1,463円</td>
                            </tr>
                            <tr>
                                <th scope="row" className="px-3 py-3 font-semibold">合計</th>
                                <td className="px-3 py-3">水道料金＋下水道料金</td>
                                <td className="px-3 py-3 text-right">約3,575円</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <p className="mt-4 leading-7 text-gray-700 dark:text-gray-300">
                    水道料金の従量分750円は、6〜10m³の5m³分（22円/m³）と11〜15m³の5m³分（128円/m³）です。
                    下水道料金の従量分770円は、9〜15m³の7m³分（110円/m³）です。
                    15m³ずつ2か月使用した場合の請求額は約7,150円が目安ですが、実際の検針量と請求期間で変わります。
                    詳しい計算は
                    <a
                        href="https://www.waterworks.metro.tokyo.lg.jp/tetsuduki/ryokin/keisan_23"
                        target="_blank"
                        rel="noreferrer"
                        className="mx-1 text-blue-700 underline underline-offset-4 dark:text-blue-300"
                    >
                        東京都水道局の23区向け計算方法
                    </a>
                    と
                    <a
                        href="https://www.waterworks.metro.tokyo.lg.jp/tetsuduki/ryokin/hayami/rh_23ku"
                        target="_blank"
                        rel="noreferrer"
                        className="mx-1 text-blue-700 underline underline-offset-4 dark:text-blue-300"
                    >
                        2か月用早見表
                    </a>
                    で確認できます。
                </p>
            </section>

            <section className="mb-8">
                <h2 className="mb-3 text-xl font-bold text-gray-900 dark:text-gray-100">
                    水道料金は地域ごとに確認する
                </h2>
                <p className="leading-7 text-gray-700 dark:text-gray-300">
                    水道は地域の水道事業者が定める料金表が適用されるため、電気やガスのように複数社のプランを自由に選んで比べる仕組みとは異なります。
                    自治体が変わると基本料金や従量料金が変わり、下水道料金も地域によって異なります。
                    賃貸住宅では、建物全体のメーターや管理会社による一括請求など、個別契約と異なる場合もあります。
                </p>
            </section>

            <section className="mb-8 rounded-xl bg-amber-50 p-5 dark:bg-amber-950/40">
                <h2 className="mb-3 text-xl font-bold text-gray-900 dark:text-gray-100">注意点</h2>
                <p className="leading-7 text-gray-700 dark:text-gray-300">
                    料金例は東京都23区の一般的な家庭用料金表による目安です。
                    減免、共同住宅扱い、自治体独自の計算方法などにより請求額は異なります。
                    最新の料金と自宅での請求額は、水道事業者の案内や検針票で確認してください。
                </p>
            </section>
        </ExplanationArticle>
    );
}
