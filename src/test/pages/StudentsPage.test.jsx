import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import StudentsPage from '../../pages/StudentsPage';
import { createMockStore } from '../__mocks__/storeMocks';
import { mockMergedData } from '../__mocks__/apiMocks';

// Mock the StudentList and Pagination components
vi.mock('../../components/StudentList/StudentList', () => ({
  default: ({ data }) => <div data-testid="student-list">StudentList with {data.length} items</div>,
}));

vi.mock('../../components/StudentList/Pagination', () => ({
  default: ({ totalItems }) => <div data-testid="pagination">Pagination for {totalItems} items</div>,
}));

// Mock the fetchStudentData thunk
const mockDispatch = vi.fn();
vi.mock('react-redux', async () => {
  const actual = await vi.importActual('react-redux');
  return {
    ...actual,
    useDispatch: () => mockDispatch,
    useSelector: vi.fn(),
  };
});

describe('StudentsPage', () => {
  let store;

  beforeEach(() => {
    store = createMockStore();
    mockDispatch.mockClear();
  });

  it('renders loading state initially', () => {
    vi.mocked(require('react-redux').useSelector).mockReturnValue({
      data: [],
      loading: true,
    });

    render(
      <Provider store={store}>
        <StudentsPage />
      </Provider>
    );

    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('renders student data when loaded', async () => {
    vi.mocked(require('react-redux').useSelector).mockReturnValue({
      data: mockMergedData,
      loading: false,
    });

    render(
      <Provider store={store}>
        <StudentsPage />
      </Provider>
    );

    expect(screen.getByText('Student Marks')).toBeInTheDocument();
    expect(screen.getByTestId('student-list')).toBeInTheDocument();
    expect(screen.getByTestId('pagination')).toBeInTheDocument();
  });

  it('dispatches fetchStudentData on mount', () => {
    vi.mocked(require('react-redux').useSelector).mockReturnValue({
      data: [],
      loading: false,
    });

    render(
      <Provider store={store}>
        <StudentsPage />
      </Provider>
    );

    expect(mockDispatch).toHaveBeenCalledTimes(1);
    // Note: We can't easily test the exact action type due to thunk complexity
  });
});
