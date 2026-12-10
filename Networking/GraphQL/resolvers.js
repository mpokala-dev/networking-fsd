const data = {
  books: [
    { id: "b1", title: "NFSD", publishedYear: 2024, authorId: "a1" },
    { id: "b2", title: "Title-2", publishedYear: 2023, authorId: "a1" },
    { id: "b3", title: "Title-3", publishedYear: 2022, authorId: "a2" },
  ],
  authors: [
    { id: "a1", name: "Madhuri" },
    { id: "a2", name: "Author-2" },
  ],
};

export const resolvers = {
  Author: {
    books: (parent, args, context, info) => {
      return data.books.filter((book) => book.authorId === parent.id);
    },
  },
  Book: {
    author: (parent, args, context, info) => {
      return data.authors.find((author) => author.id === parent.authorId);
    },
  },
  Query: {
    authors: () => {
      return data.authors;
    },
    books: () => {
      return data.books;
    },
  },
  Mutation: {
    addBook: (parent, args, context, info) => {
      console.log(args);
      data.books.push({ ...args, id: `b${data.books.length + 1}` });
      return data.books[data.books.length - 1];
    },
  },
};
