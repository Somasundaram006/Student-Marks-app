import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import StudentList from '../../../components/StudentList/StudentList';
import StudentItem from '../../../components/StudentList/StudentItem';

// Mock StudentItem component
vi.mock('../../../components/StudentList/StudentItem', () => ({
  default: ({ student }) => <div data-testid={`student-${student.id}`}>{student.name}</div>,
}));

const mockData = [
  { id: 1, name: 'John', mark1: 85, mark2: 90, mark3: 88 },
  { id: 2, name: 'Sara', mark1: 78, mark2: 82, mark3: 90 },
];

describe('StudentList', () => {
  it('renders a list of students', () => {
    render(<StudentList data={mockData} />);

    expect(screen.getByTestId('student-1')).toBeInTheDocument();
    expect(screen.getByTestId('student-2')).toBeInTheDocument();
    expect(screen.getByText('John')).toBeInTheDocument();
    expect(screen.getByText('Sara')).toBeInTheDocument();
  });

  it('renders correct number of students', () => {
    const { container } = render(<StudentList data={mockData} />);
    const studentItems = container.querySelectorAll('[data-testid^="student-"]');
    expect(studentItems).toHaveLength(2);
  });

  it('renders empty list when no data', () => {
    const { container } = render(<StudentList data={[]} />);
    const studentItems = container.querySelectorAll('[data-testid^="student-"]');
    expect(studentItems).toHaveLength(0);
  });
});
