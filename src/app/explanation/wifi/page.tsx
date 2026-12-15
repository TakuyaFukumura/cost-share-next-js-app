import type {Metadata} from 'next';
import ExplanationArticle from '../components/ExplanationArticle';

export const metadata: Metadata = {
    title: '家庭用Wi-Fiの選び方と料金の目安 | 家計負担割合計算アプリ',
    description: '光回線・ホームルーター・モバイルWi-Fiの違いと、料金を比べるポイントを解説します。',
};

export default function WifiExplanationPage() {
    return (
        <ExplanationArticle title="家庭用Wi-Fiの選び方と料金の目安">
            <p className="mb-8 leading-7 text-gray-700 dark:text-gray-300">
                家庭でインターネットを使う方法は、光回線だけではありません。
                住まいの設備や使う場所、通信量に合わせて選ぶと、使いやすさと毎月の費用のバランスを取りやすくなります。
                なお、Wi-Fiは端末を無線でつなぐ仕組みの名前で、インターネット回線そのものとは別です。
            </p>

            <section className="mb-8">
                <h2 className="mb-3 text-xl font-bold text-gray-900 dark:text-gray-100">
                    まずは3つの方式を比較
                </h2>
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[36rem] text-left text-sm text-gray-700 dark:text-gray-300">
                        <thead>
                            <tr className="border-b border-gray-200 dark:border-gray-700">
                                <th className="px-3 py-2 font-semibold">方式</th>
                                <th className="px-3 py-2 font-semibold">向いている人</th>
                                <th className="px-3 py-2 font-semibold">確認したい点</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-b border-gray-100 dark:border-gray-700">
                                <th scope="row" className="px-3 py-3 font-semibold">光回線</th>
                                <td className="px-3 py-3">自宅で仕事や動画視聴をする、複数人で安定して使いたい</td>
                                <td className="px-3 py-3">提供エリア、建物の設備、開通工事、工事費、ルーター代</td>
                            </tr>
                            <tr className="border-b border-gray-100 dark:border-gray-700">
                                <th scope="row" className="px-3 py-3 font-semibold">ホームルーター</th>
                                <td className="px-3 py-3">工事を避けたい、引っ越しやすさを重視したい</td>
                                <td className="px-3 py-3">住所での電波状況、登録住所の制限、端末代、混雑時の速度</td>
                            </tr>
                            <tr>
                                <th scope="row" className="px-3 py-3 font-semibold">モバイルWi-Fi</th>
                                <td className="px-3 py-3">外出先でも使いたい、短期利用や持ち運びを重視したい</td>
                                <td className="px-3 py-3">月間データ容量、電池、対応エリア、端末代、速度制限</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <p className="mt-4 leading-7 text-gray-700 dark:text-gray-300">
                    スマートフォンのテザリングを使う方法もあります。すでに大容量プランを契約していて利用頻度が低い場合は、
                    専用回線を増やす前に、契約中のプランでテザリングが使えるか確認してみましょう。
                </p>
            </section>

            <section className="mb-8">
                <h2 className="mb-3 text-xl font-bold text-gray-900 dark:text-gray-100">
                    料金の目安と公式プランの例
                </h2>
                <p className="mb-4 leading-7 text-gray-700 dark:text-gray-300">
                    次の金額は、2026年12月15日に確認した各社の公式料金の一例です。
                    事業者全体の平均価格ではなく、割引や端末代などの条件も異なるため、同じ条件で比較するための参考としてご覧ください。
                </p>
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[38rem] text-left text-sm text-gray-700 dark:text-gray-300">
                        <thead>
                            <tr className="border-b border-gray-200 dark:border-gray-700">
                                <th className="px-3 py-2 font-semibold">方式・プラン例</th>
                                <th className="px-3 py-2 text-right font-semibold">月額料金の例</th>
                                <th className="px-3 py-2 font-semibold">料金を見るときの注意</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-b border-gray-100 dark:border-gray-700">
                                <th scope="row" className="px-3 py-3 font-semibold">光回線：ドコモ光 1ギガ タイプA</th>
                                <td className="px-3 py-3 text-right">マンション 4,400円<br/>戸建て 5,720円</td>
                                <td className="px-3 py-3">2年定期契約の料金。工事費や契約条件は別途確認</td>
                            </tr>
                            <tr className="border-b border-gray-100 dark:border-gray-700">
                                <th scope="row" className="px-3 py-3 font-semibold">ホームルーター：home 5G</th>
                                <td className="px-3 py-3 text-right">5,280円</td>
                                <td className="px-3 py-3">対応ルーターの購入が必要。端末代や割引条件を確認</td>
                            </tr>
                            <tr className="border-b border-gray-100 dark:border-gray-700">
                                <th scope="row" className="px-3 py-3 font-semibold">ホームルーター：Rakuten Turbo</th>
                                <td className="px-3 py-3 text-right">4,840円</td>
                                <td className="px-3 py-3">専用端末代 41,580円が別途。割引適用中の解約後も残債に注意</td>
                            </tr>
                            <tr>
                                <th scope="row" className="px-3 py-3 font-semibold">モバイルWi-Fi：UQ WiMAX</th>
                                <td className="px-3 py-3 text-right">通常 5,280円<br/>割引中 4,598円</td>
                                <td className="px-3 py-3">割引は13カ月間。端末代や登録料などが別途かかる場合あり</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <p className="mt-4 leading-7 text-gray-700 dark:text-gray-300">
                    これらの公式料金例を並べると、集合住宅の光回線は4,000円台、戸建ての光回線は5,000円台後半、
                    ホームルーターやモバイルWi-Fiは5,000円前後がひとつの目安です。全国の平均価格ではなく、
                    プランやキャンペーンによって変わる参考価格としてご覧ください。
                </p>
                <p className="mt-4 leading-7 text-gray-700 dark:text-gray-300">
                    月額料金だけでなく、初期費用・工事費・端末代・必須オプション・割引終了後の料金を含めて比べましょう。
                    「実質無料」の端末や工事費は、一定期間使うことが条件の場合があります。途中で解約したときに残額が請求されるかも確認してください。
                </p>
            </section>

            <section className="mb-8 rounded-xl border border-blue-200 bg-blue-50 p-5 dark:border-blue-900 dark:bg-blue-950/40">
                <h2 className="mb-3 text-xl font-bold text-gray-900 dark:text-gray-100">
                    選ぶ前に確認すること
                </h2>
                <ol className="list-decimal space-y-3 pl-6 leading-7 text-gray-700 dark:text-gray-300">
                    <li>
                        <strong>使う住所で利用できるか：</strong>
                        光回線は建物への導入状況、ホームルーターやモバイルWi-Fiは提供エリアと室内の電波状況を確認します。
                    </li>
                    <li>
                        <strong>使い方に合うか：</strong>
                        オンライン会議、複数台の同時接続、大容量の動画やゲームを使うなら、通信の安定性やデータ容量を重視します。
                        外でも使うなら持ち運びできる端末が便利です。
                    </li>
                    <li>
                        <strong>契約期間全体でいくらか：</strong>
                        月額料金だけでなく、初期費用・端末代・工事費・解約時の費用を含め、割引が終わった後まで計算します。
                    </li>
                    <li>
                        <strong>割引の条件を確認する：</strong>
                        スマートフォンとのセット割、ポイント還元、端末代の分割割引などは、対象プランや継続期間を確認します。
                    </li>
                </ol>
            </section>

            <section className="mb-8">
                <h2 className="mb-3 text-xl font-bold text-gray-900 dark:text-gray-100">公式料金・確認先</h2>
                <ul className="list-disc space-y-2 pl-5 leading-7 text-gray-700 dark:text-gray-300">
                    <li>
                        <a className="text-blue-700 underline underline-offset-4 dark:text-blue-300"
                            href="https://www.docomo.ne.jp/internet/hikari/charge/" target="_blank" rel="noreferrer">
                            ドコモ光 料金プラン
                        </a>
                    </li>
                    <li>
                        <a className="text-blue-700 underline underline-offset-4 dark:text-blue-300"
                            href="https://www.docomo.ne.jp/home_5g/charge/" target="_blank" rel="noreferrer">
                            home 5G プラン
                        </a>
                    </li>
                    <li>
                        <a className="text-blue-700 underline underline-offset-4 dark:text-blue-300"
                            href="https://network.mobile.rakuten.co.jp/internet/turbo/fee/" target="_blank" rel="noreferrer">
                            Rakuten Turbo 料金プラン
                        </a>
                    </li>
                    <li>
                        <a className="text-blue-700 underline underline-offset-4 dark:text-blue-300"
                            href="https://www.uqwimax.jp/wimax/plan/gigahodai_plus_s/" target="_blank" rel="noreferrer">
                            UQ WiMAX ギガ放題プラスS
                        </a>
                    </li>
                </ul>
                <p className="mt-4 text-sm leading-6 text-gray-600 dark:text-gray-400">
                    料金・提供エリア・キャンペーンは変更されることがあります。申し込み前に各社の公式情報と契約条件をご確認ください。
                </p>
            </section>
        </ExplanationArticle>
    );
}
