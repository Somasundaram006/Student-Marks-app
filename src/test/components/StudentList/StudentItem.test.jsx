import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import StudentItem from '../../../components/StudentList/StudentItem';

const mockStudent = {
  id: 1,
  name: 'John Doe',
  mark1: 85,
  mark2: 90,
  mark3: 88,
};

describe('StudentItem', () => {
  it('renders student information correctly', () => {
    render(<StudentItem student={mockStudent} />);

    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getByText('Mark 1: 85')).toBeInTheDocument();
    expect(screen.getByText('Mark 2: 90')).toBeInTheDocument();
    expect(screen.getByText('Mark 3: 88')).toBeInTheDocument();
  });

  it('renders with correct structure', () => {
    const { container } = render(<StudentItem student={mockStudent} />);
    const div = container.firstChild;
    expect(div).toHaveStyle('border: 1px solid #ccc');
    expect(div).toHaveStyle('padding: 10px');
    expect(div).toHaveStyle('margin: 5px');
  });
});
