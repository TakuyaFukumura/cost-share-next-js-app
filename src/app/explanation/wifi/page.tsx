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
                    <section className="mt-6 rounded-xl border border-blue-200 bg-blue-50/70 p-5
                        dark:border-blue-900 dark:bg-blue-950/30">
                        <h4 className={subsectionHeadingClass}>enひかりの詳細</h4>
                        <dl className="space-y-4 text-gray-700 dark:text-gray-300">
                            <div>
                                <dt className="font-bold text-gray-900 dark:text-gray-100">回線と基本料金</dt>
                                <dd className="mt-1 leading-7">
                                    NTT東日本・西日本の回線を使う光コラボで、プロバイダ料金込みです。
                                    マンションタイプは月額3,520円（税込）。ただし、NTT東日本エリアで4世帯未満、
                                    NTT西日本エリアで6世帯未満の建物などは、戸建て向け料金（月額4,620円）となる場合があります。
                                    申し込み前に建物の契約タイプを確認してください。
                                </dd>
                            </div>
                            <div>
                                <dt className="font-bold text-gray-900 dark:text-gray-100">契約期間と初期費用</dt>
                                <dd className="mt-1 leading-7">
                                    最低利用期間と解約手数料はありません。契約事務手数料は新規契約で3,300円、
                                    転用・事業者変更で2,200円（税込）です。新規工事費は設備状況によって異なり、
                                    公式サイトでは工事費無料キャンペーンが案内されています。キャンペーンの条件や実施状況は申し込み時にご確認ください。
                                </dd>
                            </div>
                            <div>
                                <dt className="font-bold text-gray-900 dark:text-gray-100">IPv6接続とWi-Fi機器</dt>
                                <dd className="mt-1 leading-7">
                                    v6プラス、transix、XpassなどのIPv6接続オプションは月額198円（税込）のものがあります。
                                    利用には対応ルーター等が必要です。無線LAN機能付きホームゲートウェイのレンタルは月額330円（税込）で、
                                    ONU・VDSLモデムのレンタルは無料です。自分で対応ルーターを用意する場合と、レンタルする場合の合計額を比べましょう。
                                </dd>
                            </div>
                            <div>
                                <dt className="font-bold text-gray-900 dark:text-gray-100">
                                    Wi-Fiルーターを自分で購入する場合の目安
                                </dt>
                                <dd className="mt-1 leading-7">
                                    2026年12月の販売価格例では、一般的なWi-Fi 6対応ルーターはおよそ6,500～17,700円です。
                                    月額330円のレンタル料だけと比べると、購入費用を回収する目安は約20～54カ月です。
                                    ただし、価格や必要な性能は変わり、IPv6接続オプションの月額料金は別途かかります。
                                    購入前に、契約する接続方式に対応している機種か、電話サービスなどのためにホームゲートウェイが別途必要かを確認しましょう。
                                </dd>
                            </div>
                            <div>
                                <dt className="font-bold text-gray-900 dark:text-gray-100">
                                    IPv6接続オプションが必要かの判断ポイント
                                </dt>
                                <dd className="mt-1">
                                    <ul className="list-disc space-y-2 pl-5 leading-7">
                                        <li>
                                            今の接続がIPv6 IPoEに対応しているか、契約先やルーターの設定画面で確認します。
                                            すでに利用できているなら、同じ目的のオプションを重ねて申し込む必要はない場合があります。
                                        </li>
                                        <li>
                                            夜間など混雑する時間帯だけ速度が大きく落ち、IPv4 PPPoE接続を利用している場合は、
                                            IPv6 IPoE方式への変更で改善する可能性があります。ただし、速度の改善を保証するものではありません。
                                        </li>
                                        <li>
                                            速度に困っていなければ、追加料金を払ってまで申し込む必要性は低めです。
                                            まず時間帯を変えて速度を測り、必要を感じてから検討しましょう。
                                        </li>
                                        <li>
                                            申し込む前に、利用したい接続方式にルーターが対応しているか確認します。
                                            アパートの配線方式や建物内の共有設備がボトルネックの場合、IPv6オプションだけでは解消しないことがあります。
                                        </li>
                                    </ul>
                                </dd>
                            </div>
                            <div>
                                <dt className="font-bold text-gray-900 dark:text-gray-100">スマートフォンとの割引</dt>
                                <dd className="mt-1 leading-7">
                                    UQ mobile・ahamo・povoの対象利用者は、条件を満たして申請するとenひかりの月額料金から110円（税込）割引になる
                                    「勝手に割り」があります。スマートフォン側の料金が割引される制度ではなく、対象サービスの契約確認など条件があります。
                                </dd>
                            </div>
                        </dl>
                        <p className="mt-4 text-sm leading-6 text-gray-600 dark:text-gray-400">
                            料金・キャンペーンは変更されることがあります。最新条件は
                            <a className="ml-1 font-medium text-blue-700 underline underline-offset-4 dark:text-blue-300"
                                href="https://enhikari.jp/" target="_blank" rel="noreferrer">
                                enひかり公式サイト
                            </a>
                            でご確認ください。
                        </p>
                    </section>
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
                <h2 className={sectionHeadingClass}>そもそもIPv6接続とは？</h2>
                <div className="space-y-4 text-gray-700 dark:text-gray-300">
                    <div>
                        <h3 className={subsectionHeadingClass}>IPv4の後継となる通信ルール</h3>
                        <p className="leading-7">
                            IPv6（Internet Protocol version 6）は、インターネット上の通信先を識別するIPアドレスの新しい規格です。
                            従来のIPv4で使えるアドレスは約43億個ですが、IPv6では約3.4×10<sup>38</sup>個を使えます。
                            Wi-Fiの規格や光回線の種類とは別のもので、IPv4も現在広く使われています。
                        </p>
                    </div>
                    <div>
                        <h3 className={subsectionHeadingClass}>IPv6とIPoEは別の用語</h3>
                        <p className="leading-7">
                            IPv4・IPv6は通信で使うIPの規格、IPoE・PPPoEはプロバイダーへ接続する方式です。
                            家庭向けサービスで「IPv6接続」と案内されるものは、IPv6 IPoE接続に加え、
                            IPv4 over IPv6で従来のIPv4サイトも利用できる構成がよくあります。
                            対応方式や必要なルーターは事業者ごとに異なるため、契約前に確認しましょう。
                        </p>
                    </div>
                    <div>
                        <h3 className={subsectionHeadingClass}>IPv6にすると必ず速くなる？</h3>
                        <p className="leading-7">
                            IPv6というだけで通信が速くなるわけではありません。IPv6 IPoE方式は、PPPoE方式で混雑しやすい
                            網終端装置を経由しない経路を使うため、混雑時間帯の速度低下を受けにくくなる場合があります。
                            実際の速度は事業者や回線、アパートの配線設備、ルーターなどにも左右され、改善が保証されるものではありません。
                        </p>
                    </div>
                </div>
                <p className="mt-4 text-sm leading-6 text-gray-600 dark:text-gray-400">
                    参考：
                    <a className="ml-1 font-medium text-blue-700 underline underline-offset-4 dark:text-blue-300"
                        href="https://business.ntt-east.co.jp/column/service/flets-hikari/ipv6_ipoe.html"
                        target="_blank" rel="noreferrer">
                        NTT東日本「IPoEとは？PPPoEやIPv6、IPv4との違い」
                    </a>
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
                <h2 className={sectionHeadingClass}>申し込みから開通までの流れ</h2>
                <ol className="space-y-4">
                    <li className="flex gap-4 rounded-xl border border-blue-200 bg-white p-4 dark:border-blue-900 dark:bg-gray-800">
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-blue-700
                            text-sm font-bold text-white dark:bg-blue-500 dark:text-gray-950">
                            1
                        </span>
                        <div>
                            <h3 className="mb-1 text-lg font-bold text-gray-900 dark:text-gray-100">
                                建物の設備と工事条件を確認する
                            </h3>
                            <p className="leading-7 text-gray-700 dark:text-gray-300">
                                管理会社や大家さんに、利用できる回線、部屋までの配線方式、すでに使える無料インターネットの有無を確認します。
                                新たに配線を引く工事や壁への穴あけが必要な場合は、申し込み前に許可を取りましょう。
                            </p>
                        </div>
                    </li>
                    <li className="flex gap-4 rounded-xl border border-blue-200 bg-white p-4 dark:border-blue-900 dark:bg-gray-800">
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-blue-700
                            text-sm font-bold text-white dark:bg-blue-500 dark:text-gray-950">
                            2
                        </span>
                        <div>
                            <h3 className="mb-1 text-lg font-bold text-gray-900 dark:text-gray-100">
                                住所・建物名で提供状況を調べる
                            </h3>
                            <p className="leading-7 text-gray-700 dark:text-gray-300">
                                各社のエリア検索で住所だけでなく建物名も指定し、申し込めるプランを確認します。
                                同じアパートでも部屋や設備によって、工事の要否・料金タイプ・利用開始までの手続きが異なることがあります。
                            </p>
                        </div>
                    </li>
                    <li className="flex gap-4 rounded-xl border border-blue-200 bg-white p-4 dark:border-blue-900 dark:bg-gray-800">
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-blue-700
                            text-sm font-bold text-white dark:bg-blue-500 dark:text-gray-950">
                            3
                        </span>
                        <div>
                            <h3 className="mb-1 text-lg font-bold text-gray-900 dark:text-gray-100">
                                プランを選んで申し込む
                            </h3>
                            <p className="leading-7 text-gray-700 dark:text-gray-300">
                                月額料金だけでなく、初期費用、工事費、ルーター代、割引の終了時期を確認して申し込みます。
                                新規契約か他社からの乗り換えかを選び、案内に沿って契約者情報や支払い方法を登録します。
                            </p>
                        </div>
                    </li>
                    <li className="flex gap-4 rounded-xl border border-blue-200 bg-white p-4 dark:border-blue-900 dark:bg-gray-800">
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-blue-700
                            text-sm font-bold text-white dark:bg-blue-500 dark:text-gray-950">
                            4
                        </span>
                        <div>
                            <h3 className="mb-1 text-lg font-bold text-gray-900 dark:text-gray-100">
                                開通工事または回線切替を行う
                            </h3>
                            <p className="leading-7 text-gray-700 dark:text-gray-300">
                                工事が必要な場合は、事業者と工事日を調整し、案内に従って立ち会います。
                                工事不要の転用・事業者変更などは、指定された切替日に回線が切り替わります。
                                工事の有無や開通までの日数は、建物の設備や申し込み状況によって異なります。
                            </p>
                        </div>
                    </li>
                    <li className="flex gap-4 rounded-xl border border-blue-200 bg-white p-4 dark:border-blue-900 dark:bg-gray-800">
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-blue-700
                            text-sm font-bold text-white dark:bg-blue-500 dark:text-gray-950">
                            5
                        </span>
                        <div>
                            <h3 className="mb-1 text-lg font-bold text-gray-900 dark:text-gray-100">
                                ルーターを接続して利用を開始する
                            </h3>
                            <p className="leading-7 text-gray-700 dark:text-gray-300">
                                ONUなどの回線機器とWi-Fiルーターを接続し、説明書に沿って初期設定をします。
                                スマートフォンやパソコンからインターネットにつながることを確認したら開通です。
                            </p>
                        </div>
                    </li>
                </ol>
                <p className="mt-4 rounded-xl bg-amber-50 p-4 leading-7 text-gray-700 dark:bg-amber-950/40 dark:text-gray-300">
                    <strong>乗り換え時の注意：</strong>
                    現在の回線は、新しい回線の開通や切替が確認できてから解約手続きをすると、インターネットが使えない期間を避けやすくなります。
                    解約が自動で行われるかどうかは、乗り換え方法と事業者に確認してください。
                </p>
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
                            href="https://kakaku.com/pc/wireless-router/ranking_0077/spec=106-1/"
                            target="_blank" rel="noreferrer">
                            価格.com Wi-Fi 6ルーターの販売価格例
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
