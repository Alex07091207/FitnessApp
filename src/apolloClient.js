import { ApolloClient, InMemoryCache, HttpLink } from '@apollo/client';

// Crea una instancia de Apollo Client apuntando al endpoint GraphQL mock.
export const createApolloClient = () =>
  new ApolloClient({
    link: new HttpLink({ uri: '/graphql' }),
    cache: new InMemoryCache(),
  });