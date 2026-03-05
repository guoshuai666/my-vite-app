
// eslint-disable-next-line import/unambiguous
interface Window {
    readonly _hmt?: {
        id: string;
        push: ([string, string]) => void;
        cmd: any;
    };
    readonly portalCommon?: {
        setup: (options: PortalCommonOptionsObj) => void;
        userinfoInit: (cb: (info?: UserinfoObj) => void, isImmediately?: boolean) => void;
        hideHeaderOption: (options: {hideHeader?: boolean, hideSecondaryNav?: boolean}) => void;
    };
    readonly Swiper?: any;
    passMachine?: {
        tkDs?: {tk: string, ds: string};
        showing?: boolean;
        inited?: boolean;
    };
    ocrProduct: any;
}
