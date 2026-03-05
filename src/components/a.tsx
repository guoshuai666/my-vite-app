/* eslint-disable max-len */
// import styles from '';
import styles from './index_1200.module.scss';
import {useUserStore} from '@/store/useUserStore';
// import {ReactSVG} from 'react-svg';

function A() {
    // const isDev = __APP_ENV__;
    const login = useUserStore(state => state.login);

    return (
        <div className={styles.box}>
            aaaaa
            <div onClick={login}>jshagdhj</div>
            {/* <ReactSVG src="https://bce.bdstatic.com/portal-intl/images/console-home-search.svg" />

            <svg width="16px" height="16px" viewBox="0 0 16 16" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink"><g stroke="none" strokeWidth="1" fill="none" fillRule="evenodd" strokeLinecap="round" strokeLinejoin="round"><g id="chevron-down" stroke="#84868C"><polyline id="1-L" transform="translate(8.000000, 8.000000) scale(1, -1) rotate(90.000000) translate(-8.000000, -8.000000) " points="10 4.00000488 6 7.98734028 10 12"></polyline></g></g></svg> */}
        </div>
    );
}

export default A;
