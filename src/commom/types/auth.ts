export interface KeycloakAuthResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  expiresIn: number;
  refreshExpiresIn: number;
  scope: string;
}

export interface LoginDto {
  username: string;
  password: string;
}

export interface TokenPayload {
  exp: number;
  name: string;
  given_name: string;
  family_name: string;
  email_verified: boolean;
  cpf: string;
  email: string;
  avatar: string;
  preferred_username: string;
  subdomain: string[];
  resource_access: {
    [key: string]: {
      roles: string[];
    };
  };
}

export interface IUser {
  name: string;
  givenName: string;
  familyName: string;
  emailVerified: boolean;
  cpf: string;
  integrate_with_gryfo?: boolean;
  email: string;
  avatar: string;
  roles?: string | string[];
  username: string;
  registers: string[];
}

export interface GryfoAuthResponse {
  success: boolean;
  token: string;
}
export interface GryfoAuthDTO {
  username: string;
  password: string;
  company_external_id: string;
}
