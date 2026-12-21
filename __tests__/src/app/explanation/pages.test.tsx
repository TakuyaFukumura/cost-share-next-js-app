import {render, screen, within} from '@testing-library/react';
import '@testing-library/jest-dom';
import ExplanationIndexPage from '@/app/explanation/page';
import CalculationExplanationPage from '@/app/explanation/calculation/page';
import ElectricityExplanationPage from '@/app/explanation/electricity/page';
import GasExplanationPage from '@/app/explanation/gas/page';
import RentSubsidyExplanationPage from '@/app/explanation/rent-subsidy/page';
import WifiExplanationPage from '@/app/explanation/wifi/page';
import WaterExplanationPage from '@/app/explanation/water/page';

describe('解説ページ', () => {
    it('解説一覧に各記事へのカードリンクと計算ページへのリンクを表示する', () => {
        render(<ExplanationIndexPage/>);

        expect(screen.getByRole('heading', {name: '解説'})).toBeInTheDocument();
        expect(screen.getByRole('link', {name: /計算のしくみ/}))
            .toHaveAttribute('href', '/explanation/calculation');
        expect(screen.getByRole('link', {name: /家賃補助を受ける場合の考え方/}))
            .toHaveAttribute('href', '/explanation/rent-subsidy');
        expect(screen.getByRole('link', {name: /アパート向けWi-Fiの選び方と料金の目安/}))
            .toHaveAttribute('href', '/explanation/wifi');
        expect(screen.getByRole('link', {name: /電気料金の内訳と電力プランの比べ方/}))
            .toHaveAttribute('href', '/explanation/electricity');
        expect(screen.getByRole('link', {name: /ガス料金の内訳とガスプランの比べ方/}))
            .toHaveAttribute('href', '/explanation/gas');
        expect(screen.getByRole('link', {name: /水道料金の内訳と使用量の目安/}))
            .toHaveAttribute('href', '/explanation/water');
        expect(screen.getByRole('link', {name: '家計負担割合の計算に戻る'})).toHaveAttribute('href', '/');
    });

    it('計算ロジック記事で負担方法ごとの分担と例外注記を説明する', () => {
        render(<CalculationExplanationPage/>);

        expect(screen.getByRole('heading', {name: '計算のしくみ'})).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '負担方法を選択'})).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '収入割合の場合'})).toBeInTheDocument();
        expect(screen.getByText('夫の支出 = round(共通予算合計 × 夫の負担割合)')).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '完全折半の場合'})).toBeInTheDocument();
        expect(screen.getByText('夫の支出 = ceil(共通予算合計 ÷ 2)')).toBeInTheDocument();
        expect(screen.getAllByText(/合計負担計算対象収入が0円の場合/)).toHaveLength(2);
        expect(screen.getByRole('link', {name: '解説一覧に戻る'}))
            .toHaveAttribute('href', '/explanation');
    });

    it('家賃補助の記事を個別ページに表示し、一覧へ戻れる', () => {
        render(<RentSubsidyExplanationPage/>);

        expect(screen.getByRole('heading', {name: '家賃補助を受ける場合の考え方'})).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '公平性を考える代表的な方法'})).toBeInTheDocument();
        expect(screen.getByRole('link', {name: '解説一覧に戻る'}))
            .toHaveAttribute('href', '/explanation');
    });

    it('電気料金の記事で東京都の主なプランと比較条件を表示する', () => {
        render(<ElectricityExplanationPage/>);

        expect(screen.getByRole('heading', {name: '電気料金の内訳と電力プランの比べ方'})).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '電気料金の主な内訳'})).toBeInTheDocument();
        const billComponentsTable = screen.getByRole('table', {name: '電気料金の主な内訳'});
        expect(within(billComponentsTable).getByRole('row', {name: /燃料費調整額/})).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '電力プランを比べるときのポイント'})).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '東京都の主な電力プランを比べる例'})).toBeInTheDocument();
        const comparisonTable = screen.getByRole('table', {
            name: '東京都の一般家庭向け電力プランを30A・月260kWhで比較',
        });
        expect(within(comparisonTable).getByRole('row', {name: /東京電力EP 従量電灯B.*約9,861円/})).toBeInTheDocument();
        expect(within(comparisonTable).getByRole('row', {name: /東京ガス 基本プラン.*約9,750円/})).toBeInTheDocument();
        expect(within(comparisonTable).getByRole('row', {name: /CDエナジー ベーシックでんきB.*約9,640円/}))
            .toBeInTheDocument();
        expect(within(comparisonTable).getByRole('row', {name: /enひかり電気（2026年12月分）.*約8,320円/}))
            .toBeInTheDocument();
        expect(within(comparisonTable).getByRole('row', {name: /Looopでんき スマートタイムONE.*一律試算なし/}))
            .toBeInTheDocument();
        expect(within(comparisonTable).getByRole('link', {name: '東京電力EP 従量電灯B'}))
            .toHaveAttribute('href', 'https://www.tepco.co.jp/ep/private/plan/old01.html');
        expect(within(comparisonTable).getByRole('link', {name: '東京ガス 基本プラン'}))
            .toHaveAttribute('href', 'https://home.tokyo-gas.co.jp/gas_power/plan/power/menu_basic.html');
        expect(within(comparisonTable).getByRole('link', {name: 'CDエナジー ベーシックでんきB'}))
            .toHaveAttribute('href', 'https://www.cdedirect.co.jp/plan/denki/basic_denki/');
        expect(within(comparisonTable).getByRole('link', {name: 'enひかり電気（2026年12月分）'}))
            .toHaveAttribute('href', 'https://enhikari.jp/document/enhikaridenkikaitei20260904.pdf');
        expect(within(comparisonTable).getByRole('link', {name: /enひかり契約者向け・燃料費調整なし/}))
            .toHaveAttribute('href', 'https://enhikari.jp/denki.html');
        expect(within(comparisonTable).getByRole('link', {name: /2027年1月検針分から36.1円\/kWhに改定予定/}))
            .toHaveAttribute('href', 'https://enhikari.jp/document/enhikaridenkikaitei20261204.pdf');
        expect(within(comparisonTable).getByRole('link', {name: 'Looopでんき スマートタイムONE'}))
            .toHaveAttribute('href', 'https://looop-denki.com/pr/smarttimeone/');
        expect(screen.getByText(/燃料費調整額、再生可能エネルギー発電促進賦課金/)).toBeInTheDocument();
        expect(screen.queryByRole('heading', {name: '夫婦での分担を決める方法'})).not.toBeInTheDocument();
        expect(screen.getByRole('link', {name: '解説一覧に戻る'}))
            .toHaveAttribute('href', '/explanation');
    });

    it('ガス料金の記事で内訳、東京都の主な都市ガスプラン、比較条件を表示する', () => {
        render(<GasExplanationPage/>);

        expect(screen.getByRole('heading', {name: 'ガス料金の内訳とガスプランの比べ方'})).toBeInTheDocument();
        const billComponentsTable = screen.getByRole('table', {name: 'ガス料金の主な内訳'});
        expect(within(billComponentsTable).getByRole('row', {name: /原料費調整額/})).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: 'ガスプランを比べるときのポイント'})).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '東京都の主な都市ガスプランを比べる例'})).toBeInTheDocument();
        const comparisonTable = screen.getByRole('table', {
            name: '東京都の都市ガスプランを月30立方メートルで比較した基本料金と基準単位料金の試算',
        });
        expect(within(comparisonTable).getByRole('row', {name: /東京ガス 一般料金.*約5,884円/})).toBeInTheDocument();
        expect(within(comparisonTable).getByRole('row', {name: /CDエナジー ベーシックガス.*約4,814円/}))
            .toBeInTheDocument();
        expect(within(comparisonTable).getByRole('row', {name: /ENEOS都市ガス 標準プラン.*約5,729円/}))
            .toBeInTheDocument();
        expect(within(comparisonTable).getByRole('link', {name: '東京ガス 一般料金'}))
            .toHaveAttribute('href', 'https://home.tokyo-gas.co.jp/gas_power/plan/gas/basic.html');
        expect(within(comparisonTable).getByRole('link', {name: 'CDエナジー ベーシックガス'}))
            .toHaveAttribute('href', 'https://www.cdedirect.co.jp/plan/gas/basic_gas/');
        expect(within(comparisonTable).getByRole('link', {name: 'ENEOS都市ガス 標準プラン'}))
            .toHaveAttribute('href', 'https://www.eneos-power.co.jp/gas/contract/pdf/plan_hyojyun_20261101.pdf');
        expect(screen.getByText(/原料費調整額、割引、公的支援は含みません/)).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '都市ガスとLPガスの違い'})).toBeInTheDocument();
        expect(screen.getByRole('link', {name: '解説一覧に戻る'}))
            .toHaveAttribute('href', '/explanation');
    });

    it('水道料金の記事で料金内訳、東京都23区の例、公式情報へのリンクを表示する', () => {
        render(<WaterExplanationPage/>);

        expect(screen.getByRole('heading', {name: '水道料金の内訳と使用量の目安'})).toBeInTheDocument();
        const billComponentsTable = screen.getByRole('table', {name: '水道料金の主な内訳'});
        expect(within(billComponentsTable).getByRole('row', {name: /基本料金/})).toBeInTheDocument();
        expect(within(billComponentsTable).getByRole('row', {name: /下水道料金/})).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '使用量と料金を確認するときのポイント'})).toBeInTheDocument();
        const calculationTable = screen.getByRole('table', {
            name: '東京都23区でメーター口径20ミリ、月15立方メートル使用した場合の水道・下水道料金',
        });
        expect(within(calculationTable).getByRole('row', {name: /水道料金.*2,112円/})).toBeInTheDocument();
        expect(within(calculationTable).getByRole('row', {name: /下水道料金.*1,463円/})).toBeInTheDocument();
        expect(within(calculationTable).getByRole('row', {name: /合計.*約3,575円/})).toBeInTheDocument();
        expect(screen.getByRole('link', {name: '東京都水道局の令和7年度調査'}))
            .toHaveAttribute('href', 'https://www.waterworks.metro.tokyo.lg.jp/faq/qa-14/');
        expect(screen.getByRole('link', {name: '東京都水道局の23区向け計算方法'}))
            .toHaveAttribute('href', 'https://www.waterworks.metro.tokyo.lg.jp/tetsuduki/ryokin/keisan_23');
        expect(screen.getByRole('link', {name: '2か月用早見表'}))
            .toHaveAttribute('href', 'https://www.waterworks.metro.tokyo.lg.jp/tetsuduki/ryokin/hayami/rh_23ku');
        expect(screen.getByRole('heading', {name: '水道料金は地域ごとに確認する'})).toBeInTheDocument();
        expect(screen.getByRole('link', {name: '解説一覧に戻る'}))
            .toHaveAttribute('href', '/explanation');
    });

    it('アパート向けWi-Fiの記事で選び方、料金例、公式情報へのリンクを表示する', () => {
        render(<WifiExplanationPage/>);

        expect(screen.getByRole('heading', {name: 'アパート向けWi-Fiの選び方と料金の目安'})).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: 'まずは3つの方式を比較'})).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: 'アパート向けの主要な光回線を比較'})).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: 'enひかりの詳細'})).toBeInTheDocument();
        expect(screen.getByText('契約期間と初期費用')).toBeInTheDocument();
        expect(screen.getByText('Wi-Fiルーターを自分で購入する場合の目安')).toBeInTheDocument();
        expect(screen.getByText(/約20～54カ月/)).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: 'そもそもIPv6接続とは？'})).toBeInTheDocument();
        expect(screen.getByText(/IPv4・IPv6は通信で使うIPの規格、IPoE・PPPoEはプロバイダーへ接続する方式/))
            .toBeInTheDocument();
        expect(screen.getByRole('link', {name: 'NTT東日本「IPoEとは？PPPoEやIPv6、IPv4との違い」'}))
            .toHaveAttribute('href', 'https://business.ntt-east.co.jp/column/service/flets-hikari/ipv6_ipoe.html');
        expect(screen.getByText('IPv6接続オプションが必要かの判断ポイント')).toBeInTheDocument();
        expect(screen.getByText(/IPv6 IPoE方式への変更で改善する可能性があります/))
            .toBeInTheDocument();
        expect(screen.getByText('スマートフォンとの割引')).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '申し込みから開通までの流れ'})).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '開通工事または回線切替を行う'})).toBeInTheDocument();
        expect(screen.getByText(/現在の回線は、新しい回線の開通や切替が確認できてから/))
            .toBeInTheDocument();
        const comparisonTable = screen.getByRole('table', {name: 'アパート向けの主要な光回線の料金比較'});
        expect(within(comparisonTable).getByRole('row', {name: /ドコモ光 1ギガ タイプA/}))
            .toBeInTheDocument();
        expect(within(comparisonTable).getByRole('row', {name: /auひかり 1ギガ/}))
            .toBeInTheDocument();
        expect(within(comparisonTable).getByRole('row', {name: /enひかり/}))
            .toHaveTextContent('3,520円');
        expect(within(comparisonTable).getByRole('row', {name: /NURO 光 2.5ギガ/}))
            .toBeInTheDocument();
        expect(screen.getByText('通常 5,280円', {exact: false})).toBeInTheDocument();
        expect(screen.getByRole('link', {name: 'ドコモ光 料金プラン'}))
            .toHaveAttribute('href', 'https://www.docomo.ne.jp/internet/hikari/charge/');
        expect(screen.getByRole('link', {name: '楽天ひかり 料金表'}))
            .toHaveAttribute('href', 'https://network.mobile.rakuten.co.jp/hikari/fee/pricelist/');
        expect(screen.getByRole('link', {name: 'enひかり 公式サイト・料金'}))
            .toHaveAttribute('href', 'https://enhikari.jp/');
        expect(screen.getByRole('link', {name: '価格.com Wi-Fi 6ルーターの販売価格例'}))
            .toHaveAttribute('href', 'https://kakaku.com/pc/wireless-router/ranking_0077/spec=106-1/');
        expect(screen.getByRole('link', {name: '解説一覧に戻る'}))
            .toHaveAttribute('href', '/explanation');
    });
});
