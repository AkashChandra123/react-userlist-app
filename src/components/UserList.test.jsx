import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import UserList from './UserList';
import { server } from '../mocks/server';
import { rest } from 'msw';

test('renders users after successful API call', async () => {
  render(<UserList />);
  const userItem = await waitFor(() => screen.getByText(/Akash/i));
  expect(userItem).toBeInTheDocument();
});

test('renders error message on failed API call', async () => {
  server.use(
    rest.get('https://jsonplaceholder.typicode.com/users', (req, res, ctx) => {
      return res(ctx.status(500));
    })
  );

  render(<UserList />);
  const errorMessage = await waitFor(() => screen.getByText(/Error/i));
  expect(errorMessage).toBeInTheDocument();
});

test('shows loading state initially', () => {
  render(<UserList />);
  expect(screen.getByText(/Loading users.../i)).toBeInTheDocument();
});