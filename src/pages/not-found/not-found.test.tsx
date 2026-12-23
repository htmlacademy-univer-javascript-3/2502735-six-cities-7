import { render, screen } from '@testing-library/react';
import { wrapWithProviders } from '../../utils/mock-component';
import { makeState } from '../../utils/mocks';
import NotFound from './not-found';

describe('Page: NotFound', () => {
  it('should render the link to the main page', () => {
    const { wrappedComponent } = wrapWithProviders(<NotFound />, makeState());

    render(wrappedComponent);

    expect(screen.getByText('Return to home page')).toHaveAttribute('href', '/');
  });
});
