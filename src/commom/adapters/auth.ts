import {jwtDecode} from 'jwt-decode';
import {IUser, TokenPayload} from '../types/auth';
import {ClientBaseResponse, IClientBase} from '../types/clientBase';
import {configureStore} from '@reduxjs/toolkit';

const getRoles = (decodedToken: TokenPayload) => {
  const allRoles = Object.keys(decodedToken.resource_access).reduce<string[]>(
    (acc, key) => {
      const roles = decodedToken.resource_access[key].roles;

      roles.forEach(role => {
        acc.push(role);
      });
      return acc;
    },
    [],
  );

  return allRoles;
};

export const getUserByToken = (token: string): IUser => {
  const decodedToken = jwtDecode<TokenPayload>(token);

  const loggedUser: IUser = {
    name: decodedToken.name ?? null,
    givenName: decodedToken.given_name ?? null,
    familyName: decodedToken.family_name ?? null,
    cpf: decodedToken.cpf ?? null,
    email: decodedToken.email ?? null,
    emailVerified: decodedToken.email_verified ?? false,
    avatar: decodedToken.avatar ?? null,
    username: decodedToken.preferred_username ?? null,
    roles: getRoles(decodedToken),
    registers: decodedToken.subdomain,
  };

  return loggedUser;
};

export const getClientBasesByResponse = (
  clientBasesResponse: ClientBaseResponse[],
): IClientBase[] =>
  clientBasesResponse.map(base => ({
    ...base,
    isDeleted: base.is_deleted,
  }));
