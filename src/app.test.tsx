import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import App from './app';
import { AppRoute, AuthorizationStatus } from './const';
import { createMockStore } from './utils/mock-component';
import { makeState } from './utils/mocks';

describe('Application routing', () => {
  const renderPage = (path: string, status = AuthorizationStatus.NoAuth) => {
    const { store, mockAPI } = createMockStore(makeState(status));
    mockAPI.onAny().reply(200, []);
    window.history.pushState({}, '', path);

    render(
      <Provider store={store}>
        <App />
      </Provider>
    );
  };

  it('should render the main page', () => {
    renderPage(AppRoute.Home);

    expect(screen.getByText(/to stay in Paris/)).toBeInTheDocument();
  });

  it('should render the login page', () => {
    renderPage(AppRoute.Login);

    expect(screen.getByRole('heading', { name: 'Sign in' })).toBeInTheDocument();
  });

  it('should redirect the guest from favorites to login', () => {
    renderPage(AppRoute.Favorites);

    expect(screen.getByRole('heading', { name: 'Sign in' })).toBeInTheDocument();
  });

  it('should render favorites for the authorized user', () => {
    renderPage(AppRoute.Favorites, AuthorizationStatus.Auth);

    expect(screen.getByText('Saved listing')).toBeInTheDocument();
  });

  it('should render the offer page', () => {
    renderPage('/offer/1');

    expect(screen.getByText('Meet the host')).toBeInTheDocument();
  });

  it('should render the 404 page for an unknown address', () => {
    renderPage('/unknown');

    expect(screen.getByText('404')).toBeInTheDocument();
  });
});
