import { MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { AppRoute, AuthorizationStatus } from '../../const';
import { useAppDispatch, useAppSelector } from '../../hooks/use-store';
import { logoutAction } from '../../store/api-actions';
import { selectAuthorizationStatus, selectFavorites, selectUserEmail } from '../../store/selectors';

type HeaderProps = {
  hasNavigation?: boolean;
};

function Header({ hasNavigation = true }: HeaderProps): JSX.Element {
  const dispatch = useAppDispatch();
  const authorizationStatus = useAppSelector(selectAuthorizationStatus);
  const userEmail = useAppSelector(selectUserEmail);
  const favorites = useAppSelector(selectFavorites);

  const handleLogoutClick = (evt: MouseEvent<HTMLAnchorElement>) => {
    evt.preventDefault();
    void dispatch(logoutAction());
  };

  let navigation = (
    <ul key="guest" className="header__nav-list">
      <li className="header__nav-item user">
        <Link className="header__nav-link header__nav-link--profile" to={AppRoute.Login}>
          <div className="header__avatar-wrapper user__avatar-wrapper"></div>
          <span className="header__login">Sign in</span>
        </Link>
      </li>
    </ul>
  );

  if (authorizationStatus === AuthorizationStatus.Auth) {
    navigation = (
      <ul key="user" className="header__nav-list">
        <li className="header__nav-item user">
          <Link className="header__nav-link header__nav-link--profile" to={AppRoute.Favorites}>
            <div className="header__avatar-wrapper user__avatar-wrapper"></div>
            <span className="header__user-name user__name">{userEmail}</span>
            <span className="header__favorite-count">{favorites.length}</span>
          </Link>
        </li>
        <li className="header__nav-item">
          <a className="header__nav-link" href="/" onClick={handleLogoutClick}>
            <span className="header__signout">Log Out</span>
          </a>
        </li>
      </ul>
    );
  }

  if (authorizationStatus === AuthorizationStatus.Unknown) {
    navigation = <ul key="unknown" className="header__nav-list"></ul>;
  }

  return (
    <header className="header">
      <div className="container">
        <div className="header__wrapper">
          <div className="header__left">
            <Link className="header__logo-link" to={AppRoute.Home}>
              <img className="header__logo" src="img/logo.svg" alt="6 cities logo" width="81" height="41" />
            </Link>
          </div>
          {hasNavigation && <nav className="header__nav">{navigation}</nav>}
        </div>
      </div>
    </header>
  );
}

export default Header;
