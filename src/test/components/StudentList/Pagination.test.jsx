import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import Pagination from '../../../components/StudentList/Pagination';
import { createMockStore } from '../../__mocks__/storeMocks';

const renderWithProvider = (component, store) => {
  return render(<Provider store={store}>{component}</Provider>);
};

describe('Pagination', () => {
  it('renders pagination controls', () => {
    const store = createMockStore({
      pagination: { currentPage: 1, itemsPerPage: 3 },
    });

    renderWithProvider(<Pagination totalItems={10} />, store);

    expect(screen.getByText('Page 1 of 4')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Previous' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Next' })).toBeInTheDocument();
  });

  it('disables Previous button on first page', () => {
    const store = createMockStore({
      pagination: { currentPage: 1, itemsPerPage: 3 },
    });

    renderWithProvider(<Pagination totalItems={10} />, store);

    const prevButton = screen.getByRole('button', { name: 'Previous' });
    expect(prevButton).toBeDisabled();
  });

  it('disables Next button on last page', () => {
    const store = createMockStore({
      pagination: { currentPage: 4, itemsPerPage: 3 },
    });

    renderWithProvider(<Pagination totalItems={10} />, store);

    const nextButton = screen.getByRole('button', { name: 'Next' });
    expect(nextButton).toBeDisabled();
  });

  it('dispatches nextPage action when Next button is clicked', () => {
    const store = createMockStore({
      pagination: { currentPage: 1, itemsPerPage: 3 },
    });

    renderWithProvider(<Pagination totalItems={10} />, store);

    const nextButton = screen.getByRole('button', { name: 'Next' });
    fireEvent.click(nextButton);

    const actions = store.getState().pagination;
    expect(actions.currentPage).toBe(2);
  });

  it('dispatches prevPage action when Previous button is clicked', () => {
    const store = createMockStore({
      pagination: { currentPage: 2, itemsPerPage: 3 },
    });

    renderWithProvider(<Pagination totalItems={10} />, store);

    const prevButton = screen.getByRole('button', { name: 'Previous' });
    fireEvent.click(prevButton);

    const actions = store.getState().pagination;
    expect(actions.currentPage).toBe(1);
  });
});
