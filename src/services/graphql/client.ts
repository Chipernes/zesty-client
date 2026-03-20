import {
  ApolloClient,
  ApolloLink,
  InMemoryCache,
  createHttpLink,
  fromPromise,
} from '@apollo/client';
import { setContext } from '@apollo/client/link/context';
import { onError } from '@apollo/client/link/error';

const httpLink = createHttpLink({
  uri: import.meta.env.VITE_API_ENDPOINT,
  credentials: 'include',
});

const getAccessToken = (): string | null => {
  try {
    const userDataStr = localStorage.getItem('user');
    if (!userDataStr) return null;

    const userData = JSON.parse(userDataStr) as { accessToken?: string };
    return userData.accessToken ?? null;
  } catch {
    return null;
  }
};

const saveAccessToken = (token: string): void => {
  try {
    const userDataStr = localStorage.getItem('user');
    const userData = userDataStr ? (JSON.parse(userDataStr) as Record<string, unknown>) : {};
    userData.accessToken = token;
    localStorage.setItem('user', JSON.stringify(userData));
  } catch {
  }
};

export const logout = (): void => {
  localStorage.removeItem('user');
};

const authLink = setContext((_req, { headers }) => {
  const token = getAccessToken();
  return {
    headers: {
      ...headers,
      Authorization: token ? `Bearer ${token}` : '',
      Source: 'zesty-client',
    },
  };
});

const refreshMutationCall = `
mutation Refresh {
  refresh {
    accessToken
  }
}`;

type ErrorExtensionsType = {
  code: string;
  originalError?: {
    message: string;
    statusCode: number;
  };
  stacktrace: string[];
};

const errorLink = onError(({ graphQLErrors, operation, forward }) => {
  if (!graphQLErrors) return undefined;

  const authError = graphQLErrors.find((err) => {
    const code = err.extensions ? Number((err.extensions as ErrorExtensionsType)?.originalError?.statusCode) : 500;
    return code === 401 || code === 403;
  });

  if (authError) {
    return fromPromise(
      fetch(import.meta.env.VITE_API_ENDPOINT, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          query: refreshMutationCall,
        }),
      })
        .then((res) => res.json())
        .then((res) => {
          const newAccessToken = res.data?.refresh?.accessToken;

          if (!newAccessToken) {
            logout();
            throw new Error('Failed to refresh token');
          }

          saveAccessToken(newAccessToken);

          const oldHeaders = operation.getContext().headers || {};
          operation.setContext({
            headers: {
              ...oldHeaders,
              Authorization: `Bearer ${newAccessToken}`,
            },
          });

          return true;
        }),
    ).flatMap(() => forward(operation));
  }

  return undefined;
});

const client = new ApolloClient({
  link: ApolloLink.from([errorLink, authLink, httpLink]),
  cache: new InMemoryCache({ addTypename: false }),
});

export default client;
