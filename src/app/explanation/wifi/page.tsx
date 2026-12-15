import type {Metadata} from 'next';
import ExplanationArticle from '../components/ExplanationArticle';

const sectionHeadingClass = 'mb-4 rounded-r-lg border-l-4 border-blue-600 bg-blue-50 px-4 py-3 text-xl ' +
    'font-bold text-blue-950 dark:border-blue-400 dark:bg-blue-950/50 dark:text-blue-100';
const subsectionHeadingClass = 'mb-3 border-b-2 border-blue-200 pb-2 text-lg font-bold text-blue-900 ' +
    'dark:border-blue-800 dark:text-blue-200';

export const metadata: Metadata = {
    title: 'アパート向けWi-Fiの選び方と料金の目安 | 家計負担割合計算アプリ',
    description: 'アパートで使える光回線・ホームルーター・モバイルWi-Fiの選び方と料金を解説します。',
};

export default function WifiExplanationPage() {
    return (
        <ExplanationArticle title="アパート向けWi-Fiの選び方と料金の目安">
            <p className="mb-8 leading-7 text-gray-700 dark:text-gray-300">
                アパートでは、建物にどの回線設備が導入されているか、部屋までどの方式で配線されているかによって、
                選べるサービスや実際の通信速度が変わります。工事の可否も含めて確認し、使い方と毎月の費用に合う方法を選びましょう。
                なお、Wi-Fiは端末を無線でつなぐ仕組みの名前で、インターネット回線そのものとは別です。
            </p>

            <section className="mb-8">
                <h2 className={sectionHeadingClass}>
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
                                <td className="px-3 py-3">部屋に光配線があり、安定した速度を重視したい</td>
                                <td className="px-3 py-3">建物の導入状況、部屋までの配線方式、工事許可</td>
                            </tr>
                            <tr className="border-b border-gray-100 dark:border-gray-700">
                                <th scope="row" className="px-3 py-3 font-semibold">ホームルーター</th>
                                <td className="px-3 py-3">回線工事ができない、または工事を避けたい</td>
                                <td className="px-3 py-3">部屋の電波状況、登録住所の制限、端末代</td>
                            </tr>
                            <tr>
                                <th scope="row" className="px-3 py-3 font-semibold">モバイルWi-Fi</th>
                                <td className="px-3 py-3">外出先にも持ち運びたい、短期利用したい</td>
                                <td className="px-3 py-3">月間データ容量、電池、部屋の電波、速度制限</td>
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
                <h2 className={sectionHeadingClass}>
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
                                <td className="px-3 py-3 text-right">アパート 4,400円</td>
                                <td className="px-3 py-3">2年定期契約の例。建物の設備や工事条件を別途確認</td>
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
                    これらの公式料金例では、アパート向け光回線は月4,000円台、ホームルーターやモバイルWi-Fiは月5,000円前後がひとつの目安です。
                    全国の平均価格ではなく、プランやキャンペーンによって変わる参考価格としてご覧ください。
                </p>
                <section className="mt-8">
                    <h3 className={subsectionHeadingClass}>
                        アパート向けの主要な光回線を比較
                    </h3>
                    <p className="mb-4 leading-7 text-gray-700 dark:text-gray-300">
                        2026年12月16日時点の公式サイトに掲載された、アパート・マンション向けの税込通常月額料金です。
                        工事費・初期費用・オプション・スマートフォンとのセット割や期間限定キャンペーンは含めていません。
                        auひかりは2027年1月に料金改定が予定されています。
                    </p>
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[46rem] text-left text-sm text-gray-700 dark:text-gray-300">
                            <caption className="sr-only">アパート向けの主要な光回線の料金比較</caption>
                            <thead>
                                <tr className="border-b border-gray-200 dark:border-gray-700">
                                    <th className="px-3 py-2 font-semibold">サービス</th>
                                    <th className="px-3 py-2 text-right font-semibold">アパートの月額例</th>
                                    <th className="px-3 py-2 font-semibold">比較ポイント</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="border-b border-gray-100 dark:border-gray-700">
                                    <th scope="row" className="px-3 py-3 font-semibold">ドコモ光 1ギガ タイプA</th>
                                    <td className="px-3 py-3 text-right">4,400円</td>
                                    <td className="px-3 py-3">
                                        NTT回線。ドコモの対象スマートフォンがあればセット割を確認。
                                    </td>
                                </tr>
                                <tr className="border-b border-gray-100 dark:border-gray-700">
                                    <th scope="row" className="px-3 py-3 font-semibold">SoftBank 光＋ 1ギガ</th>
                                    <td className="px-3 py-3 text-right">4,510円</td>
                                    <td className="px-3 py-3">
                                        NTT回線・2年自動更新プランの例。SoftBank・Y!mobileのセット割は対象プランや指定オプションを確認。
                                    </td>
                                </tr>
                                <tr className="border-b border-gray-100 dark:border-gray-700">
                                    <th scope="row" className="px-3 py-3 font-semibold">auひかり 1ギガ</th>
                                    <td className="px-3 py-3 text-right">4,455円<br/>1月から4,785円</td>
                                    <td className="px-3 py-3">
                                        ネットのみの料金例。建物の設備・地域でプランが異なります。
                                        スマートバリューには電話サービス等の条件あり。
                                    </td>
                                </tr>
                                <tr className="border-b border-gray-100 dark:border-gray-700">
                                    <th scope="row" className="px-3 py-3 font-semibold">楽天ひかり</th>
                                    <td className="px-3 py-3 text-right">4,180円</td>
                                    <td className="px-3 py-3">
                                        フレッツ光系。楽天モバイルとのポイント特典は条件やエントリー方法を確認。
                                    </td>
                                </tr>
                                <tr className="border-b border-gray-100 dark:border-gray-700">
                                    <th scope="row" className="px-3 py-3 font-semibold">enひかり</th>
                                    <td className="px-3 py-3 text-right">3,520円</td>
                                    <td className="px-3 py-3">
                                        NTT回線。契約期間の縛り・解約手数料なし。IPv6接続やWi-Fiルーターは別料金。
                                        東日本は4世帯未満、西日本は6世帯未満の建物などでは戸建て料金になる場合があります。
                                    </td>
                                </tr>
                                <tr>
                                    <th scope="row" className="px-3 py-3 font-semibold">NURO 光 2.5ギガ</th>
                                    <td className="px-3 py-3 text-right">4,730円（M）<br/>5,720円（H）</td>
                                    <td className="px-3 py-3">
                                        最大2.5Gbpsのプラン。40戸以上はM、39戸以下はHなど建物情報で決まり、提供エリアも限られます。
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p className="mt-4 leading-7 text-gray-700 dark:text-gray-300">
                        光コラボ（ドコモ光・SoftBank 光＋・楽天ひかりなど）はNTT東日本・西日本の回線設備を利用するサービスです。
                        アパートでは同じ建物でも部屋までの配線が光ファイバー・LAN・電話線（VDSL）などで異なり、最大速度に影響します。
                        管理会社に導入済み設備と工事可否を確認し、住所だけでなく建物名まで入力して提供状況を調べましょう。
                    </p>
                </section>
                <p className="mt-4 leading-7 text-gray-700 dark:text-gray-300">
                    月額料金だけでなく、初期費用・工事費・端末代・必須オプション・割引終了後の料金を含めて比べましょう。
                    「実質無料」の端末や工事費は、一定期間使うことが条件の場合があります。途中で解約したときに残額が請求されるかも確認してください。
                </p>
            </section>

            <section className="mb-8 rounded-xl border border-blue-200 bg-blue-50 p-5 dark:border-blue-900 dark:bg-blue-950/40">
                <h2 className={sectionHeadingClass}>
                    選ぶ前に確認すること
                </h2>
                <ol className="list-decimal space-y-3 pl-6 leading-7 text-gray-700 dark:text-gray-300">
                    <li>
                        <strong>建物の設備と工事可否：</strong>
                        管理会社に回線導入状況や部屋までの配線方式を聞き、外壁工事・室内工事が必要な場合は許可を確認します。
                    </li>
                    <li>
                        <strong>使い方に合うか：</strong>
                        オンライン会議、複数台の同時接続、大容量の動画やゲームを使うなら、通信の安定性やデータ容量を重視します。
                        外でも使うなら持ち運びできる端末が便利です。
                    </li>
                    <li>
                        <strong>部屋で電波が届くか：</strong>
                        ホームルーターやモバイルWi-Fiは、建物の構造や設置場所によって電波が弱くなることがあります。
                        可能であれば、利用場所での電波状況を確認します。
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
                <h2 className={sectionHeadingClass}>公式料金・確認先</h2>
                <ul className="list-disc space-y-2 pl-5 leading-7 text-gray-700 dark:text-gray-300">
                    <li>
                        <a className="text-blue-700 underline underline-offset-4 dark:text-blue-300"
                            href="https://www.docomo.ne.jp/internet/hikari/charge/" target="_blank" rel="noreferrer">
                            ドコモ光 料金プラン
                        </a>
                    </li>
                    <li>
                        <a className="text-blue-700 underline underline-offset-4 dark:text-blue-300"
                            href="https://www.softbank.jp/internet/sbhikari/price/" target="_blank" rel="noreferrer">
                            SoftBank 光＋ 料金
                        </a>
                    </li>
                    <li>
                        <a className="text-blue-700 underline underline-offset-4 dark:text-blue-300"
                            href="https://www.au.com/internet/auhikari_1g/charge/" target="_blank" rel="noreferrer">
                            auひかり ホーム1ギガ 料金
                        </a>
                    </li>
                    <li>
                        <a className="text-blue-700 underline underline-offset-4 dark:text-blue-300"
                            href="https://www.au.com/internet/mansion/mansion-giga/charge/" target="_blank" rel="noreferrer">
                            auひかり マンション 料金
                        </a>
                    </li>
                    <li>
                        <a className="text-blue-700 underline underline-offset-4 dark:text-blue-300"
                            href="https://network.mobile.rakuten.co.jp/hikari/fee/pricelist/" target="_blank" rel="noreferrer">
                            楽天ひかり 料金表
                        </a>
                    </li>
                    <li>
                        <a className="text-blue-700 underline underline-offset-4 dark:text-blue-300"
                            href="https://enhikari.jp/" target="_blank" rel="noreferrer">
                            enひかり 公式サイト・料金
                        </a>
                    </li>
                    <li>
                        <a className="text-blue-700 underline underline-offset-4 dark:text-blue-300"
                            href="https://www.nuro.jp/hikari/house/price/" target="_blank" rel="noreferrer">
                            NURO 光 戸建ての料金
                        </a>
                    </li>
                    <li>
                        <a className="text-blue-700 underline underline-offset-4 dark:text-blue-300"
                            href="https://www.nuro.jp/hikari/mansion/price/" target="_blank" rel="noreferrer">
                            NURO 光 マンションの料金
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
