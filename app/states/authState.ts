export type UserInfo = {
  id: number,
  name: string,
  phone_number: string,
  email: string,
  access: string;
  refresh: string;
};

export type UserInfoState = {
  user_info: UserInfo | undefined,
  loading: boolean,
  success?: boolean,
  error: string | null
}

export type SentUserOtpDetails = {
  detail: string | null;
  loading: boolean;
  success?: boolean;
  error: string | null
};

export const SentUserOtpDetailsInitialState: SentUserOtpDetails = {
  detail: null,
  loading: false,
  error: null
};

export const UserInfoInitialState: UserInfoState = {
  user_info: undefined,
  loading: false,
  error: null
};