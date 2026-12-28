import express from 'express';
import { buildSchema } from 'graphql';
import { graphqlHTTP } from 'express-graphql';

const PORT = 4000;

// Sample student records
const students = [
  { id: '1', name: 'Aarav', age: 20, branch: 'CSE' },
  { id: '2', name: 'Diya', age: 21, branch: 'IT' },
];

// Define GraphQL schema
const schema = buildSchema(`
  type Student {
    id: ID!
    name: String!
    age: Int!
    branch: String!
  }

  type Query {
    students: [Student]
    student(id: ID!): Student
  }
`);

// Resolver functions
const root = {
  students: () => students,
  student: ({ id }) => students.find((s) => s.id === id) || null,
};

// Create Express application
const app = express();

app.use(
  '/graphql',
  graphqlHTTP({
    schema,
    rootValue: root,
    graphiql: true,
  })
);

app.listen(PORT, () => {
  console.log(`GraphQL server running at http://localhost:${PORT}/graphql`);
});
