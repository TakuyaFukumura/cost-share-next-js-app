import {downloadFile} from '@/lib/downloadFile';

const originalCreateObjectURL = Object.getOwnPropertyDescriptor(URL, 'createObjectURL');
const originalRevokeObjectURL = Object.getOwnPropertyDescriptor(URL, 'revokeObjectURL');
const createObjectURLMock = jest.fn<string, [blob: Blob]>(() => 'blob:test-export');
const revokeObjectURLMock = jest.fn();

describe('downloadFile', () => {
    beforeEach(() => {
        createObjectURLMock.mockClear();
        revokeObjectURLMock.mockClear();
        Object.defineProperty(URL, 'createObjectURL', {
            configurable: true,
            value: createObjectURLMock,
        });
        Object.defineProperty(URL, 'revokeObjectURL', {
            configurable: true,
            value: revokeObjectURLMock,
        });
        jest.useFakeTimers();
    });

    afterEach(() => {
        jest.useRealTimers();
        if (originalCreateObjectURL) {
            Object.defineProperty(URL, 'createObjectURL', originalCreateObjectURL);
        } else {
            Reflect.deleteProperty(URL, 'createObjectURL');
        }
        if (originalRevokeObjectURL) {
            Object.defineProperty(URL, 'revokeObjectURL', originalRevokeObjectURL);
        } else {
            Reflect.deleteProperty(URL, 'revokeObjectURL');
        }
        jest.restoreAllMocks();
    });

    it('ファイルダウンロードを開始して一時URLを解放する', () => {
        let clickedFileName = '';
        const clickSpy = jest.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function (this: HTMLAnchorElement) {
            clickedFileName = this.download;
        });

        downloadFile({
            fileName: '家計負担割合計算結果_20261218.json',
            content: '{"income":{"total":0}}',
            mimeType: 'application/json;charset=utf-8',
        });

        const blob = createObjectURLMock.mock.calls[0][0];
        expect(blob).toBeInstanceOf(Blob);
        if (!(blob instanceof Blob)) {
            throw new Error('Expected download content to be a Blob');
        }
        expect(blob.type).toBe('application/json;charset=utf-8');
        expect(clickedFileName).toBe('家計負担割合計算結果_20261218.json');
        expect(clickSpy).toHaveBeenCalledTimes(1);
        expect(document.body.querySelector('a')).toBeNull();
        expect(revokeObjectURLMock).not.toHaveBeenCalled();

        jest.runAllTimers();

        expect(revokeObjectURLMock).toHaveBeenCalledWith('blob:test-export');
    });
});
