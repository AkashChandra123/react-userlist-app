import { rest } from 'msw';

export const handlers = [
  rest.get('https://jsonplaceholder.typicode.com/users', (req, res, ctx) => {
    return res(
      ctx.json([{ id: 1, name: 'Akash', email: 'akash@example.com' }])
    );
  }),
];