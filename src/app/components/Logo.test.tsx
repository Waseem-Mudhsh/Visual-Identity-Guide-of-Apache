import { render } from '@testing-library/react';
import { Logo } from './Logo';

describe('Logo', () => {
  it('renders the logo with primary variant', () => {
    const { container } = render(<Logo variant="primary" size="medium" />);
    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });
});