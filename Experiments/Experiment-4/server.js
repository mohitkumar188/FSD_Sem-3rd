const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

const schema = buildSchema(`
  type Student {
    id: ID!
    name: String!
    branch: String!
    semester: Int!
  }

  type Query {
    students: [Student]
    student(id: ID!): Student
  }

  type Mutation {
    addStudent(name: String!, branch: String!, semester: Int!): Student
  }
`);

const studentsData = [
    { id: '1', name: 'Aarav', branch: 'CSE', semester: 5 },
    { id: '2', name: 'Priya', branch: 'ECE', semester: 3 },
    { id: '3', name: 'Rohan', branch: 'IT', semester: 7 }
];

const root = {
    students: () => studentsData,
    student: ({ id }) => studentsData.find(s => s.id === id),
    addStudent: ({ name, branch, semester }) => {
        const newStudent = {
            id: String(studentsData.length + 1),
            name,
            branch,
            semester
        };
        studentsData.push(newStudent);
        return newStudent;
    }
};

const app = express();

app.use('/graphql', graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true
}));

app.listen(4000, () => {
    console.log('GraphQL server running at http://localhost:4000/graphql');
});