### GraphQL APIs

- npm i @apollo/server graphql
- write sample index.js from apollo server doc
- lets build schema
  - build the following schema
    type book{
    id,
    title,
    author,
    publishedYear
    }
    type author {
    id,
    name,
    books:[book]
    }
  - Data

- define typeDefs (typeDefinition)
  - define different custom types used in the schema (ex: type book)
  - define type Query
  - define type Mutation
- define resolvers (where we write the execution part of the cutom type, query and mutation)
  - by writing the resolvers we should be able to see the Apollo server running and with the defined available types displayed on the left panel to query/select various structured response
