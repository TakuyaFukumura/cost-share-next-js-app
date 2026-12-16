import type {Metadata} from 'next';
import ExplanationArticle from '../components/ExplanationArticle';

export const metadata: Metadata = {
    title: '電気料金の内訳と家計での分担方法 | 家計負担割合計算アプリ',
    description: '電気料金の内訳や電力プランの比べ方、夫婦で公平に分担する考え方を解説します。',
};

export default function ElectricityExplanationPage() {
    return (
        <ExplanationArticle title="電気料金の内訳と家計での分担方法">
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

            <section className="mb-8 rounded-xl border border-blue-200 bg-blue-50 p-5 dark:border-blue-900 dark:bg-blue-950/40">
                <h2 className="mb-3 text-xl font-bold text-gray-900 dark:text-gray-100">
                    夫婦での分担を決める方法
                </h2>
                <p className="mb-4 leading-7 text-gray-700 dark:text-gray-300">
                    2人で暮らすために使う電気は、共通の生活費として扱う方法が分かりやすいでしょう。
                    共通予算に含めたうえで、家計全体のルールに沿って負担します。
                </p>
                <ul className="list-disc space-y-3 pl-6 leading-7 text-gray-700 dark:text-gray-300">
                    <li>
                        <strong>共通費としてまとめる：</strong>
                        毎月の電気料金を共通予算に含め、合意した負担割合で分担します。
                        本アプリでは、予算の「光熱費」に含めるか、必要に応じて予算項目を分けて管理できます。
                    </li>
                    <li>
                        <strong>個人利用分を分ける：</strong>
                        仕事部屋の暖房など、特定の人だけが使う分を分けたい場合は、測定方法と負担ルールを先に話し合います。
                        推測だけで毎月の請求額を割り振ると、かえって不公平感につながることがあります。
                    </li>
                </ul>
                <p className="mt-4 leading-7 text-gray-700 dark:text-gray-300">
                    季節や在宅時間によって使用量は変わります。単月の増減だけで判断せず、
                    数カ月から1年程度の傾向を見て、必要なら予算や分担ルールを見直しましょう。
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
