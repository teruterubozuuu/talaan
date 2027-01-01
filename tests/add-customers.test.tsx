import { render, screen, waitFor } from '@testing-library/react';
import { afterEach, expect, test, vi } from 'vitest';
import { cleanup } from '@testing-library/react';
import AddCustomers from "@/components/pages/customers/AddCustomers";
import userEvent from '@testing-library/user-event';

// Pretend popup messages
vi.mock('@/components/ui/toast', () => ({
  toast: { add: vi.fn(), promise: (p: Promise<unknown>) => p },
}));

// Pretend the form is always valid
vi.mock('@/lib/schema/customers.schema', () => ({
  CustomersSchema: { safeParse: () => ({ success: true }) },
}));

afterEach(() => cleanup());

test('success: the customer is added to the list', async () => {
  // Pretend the server says "OK"
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('{"name":"Juan"}')));
  const setList = vi.fn();
  const user = userEvent.setup();

  render(<AddCustomers setCustomersList={setList} />);
  await user.click(screen.getByText('+ Add Customers'));
  await user.type(screen.getByLabelText('Full name'), 'Juan');
  await user.click(screen.getByText('Submit'));

  await waitFor(() => expect(setList).toHaveBeenCalled());
});

test('failure: the customer is NOT added', async () => {
  // Pretend the server is broken
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('{}', { status: 500 })));
  const errorLog = vi.spyOn(console, 'error'); // watch for your catch block
  const setList = vi.fn();
  const user = userEvent.setup();

  render(<AddCustomers setCustomersList={setList} />);
  await user.click(screen.getByText('+ Add Customers'));
  await user.type(screen.getByLabelText('Full name'), 'Juan');
  await user.click(screen.getByText('Submit'));

  await waitFor(() => expect(errorLog).toHaveBeenCalled());
  expect(setList).not.toHaveBeenCalled();
});