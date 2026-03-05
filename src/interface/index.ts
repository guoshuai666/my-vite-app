export interface UserState {
  user: null;
  isLoggedIn: boolean;
  login: () => void;
  logout: () => void;
}
