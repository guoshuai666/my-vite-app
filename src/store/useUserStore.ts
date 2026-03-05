import {create} from 'zustand';
import {UserState} from '@/interface/index';

export const useUserStore = create<UserState>(
    set => ({
        user: null,
        isLoggedIn: false,

        login: () => set({
            isLoggedIn: true,
        }),

        logout: () => set({
            user: null,
            isLoggedIn: false,
        }),
    })
);
