import { Link } from 'react-router-dom';
import { useState, useCallback, useMemo } from 'react';
import CitiesList from '../../components/cities-list/cities-list';
import OfferList from '../../components/offer-list/offer-list';
import Spinner from '../../components/spinner/spinner';
import SortOptions, { SortType } from '../../components/sort-options/sort-options';
import Map from '../../components/map/map';
import { AppRoute, AuthorizationStatus, CITIES } from '../../const';
import { useAppDispatch, useAppSelector } from '../../hooks/use-store';
import { changeCity } from '../../store/action';
import { makeSelectSortedCityOffers, selectAuthorizationStatus, selectCity, selectCityOffers, selectHasError, selectIsOffersLoading, selectOffers, selectUserEmail } from '../../store/selectors';

function Home(): JSX.Element {
  const dispatch = useAppDispatch();
  const activeCity = useAppSelector(selectCity);
  const offers = useAppSelector(selectOffers);
  const cityOffers = useAppSelector(selectCityOffers);
  const isOffersLoading = useAppSelector(selectIsOffersLoading);
  const hasError = useAppSelector(selectHasError);
  const authorizationStatus = useAppSelector(selectAuthorizationStatus);
  const userEmail = useAppSelector(selectUserEmail);

  const [activeSort, setActiveSort] = useState<SortType>('Popular');
  const [selectedPoint, setSelectedPoint] = useState<string | null>(null);

  const selectSortedOffers = useMemo(makeSelectSortedCityOffers, []);
  const sortedOffers = useAppSelector((state) =>
    selectSortedOffers(state, activeSort)
  );

  const city = useMemo(
    () => cityOffers[0]?.city.location ?? offers[0]?.city.location,
    [cityOffers, offers]
  );

  const points = useMemo(
    () => sortedOffers.map(({ id, location }) => ({ id, location })),
    [sortedOffers]
  );

  const handleCityChange = useCallback(
    (newCity: string) => {
      setSelectedPoint(null);
      dispatch(changeCity(newCity));
    },
    [dispatch]
  );

  const handleOfferHover = useCallback((offerId: string | null) => {
    setSelectedPoint(offerId);
  }, []);

  return (
    <div className="page page--gray page--main">
      <header className="header">
        <div className="container">
          <div className="header__wrapper">
            <div className="header__left">
              <a className="header__logo-link header__logo-link--active">
                <img
                  className="header__logo"
                  src="img/logo.svg"
                  alt="6 cities logo"
                  width="81"
                  height="41"
                />
              </a>
            </div>
            <nav className="header__nav">
              {authorizationStatus === AuthorizationStatus.Auth ? (
                <ul className="header__nav-list">
                  <li className="header__nav-item user">
                    <Link
                      className="header__nav-link header__nav-link--profile"
                      to={AppRoute.Favorites}
                    >
                      <div className="header__avatar-wrapper user__avatar-wrapper"></div>
                      <span className="header__user-name user__name">
                        {userEmail ?? 'User'}
                      </span>
                      <span className="header__favorite-count">3</span>
                    </Link>
                  </li>
                  <li className="header__nav-item">
                    <a className="header__nav-link" href="#">
                      <span className="header__signout">Sign out</span>
                    </a>
                  </li>
                </ul>
              ) : (
                <ul className="header__nav-list">
                  <li className="header__nav-item user">
                    <Link
                      className="header__nav-link header__nav-link--profile"
                      to={AppRoute.Login}
                    >
                      <div className="header__avatar-wrapper user__avatar-wrapper"></div>
                      <span className="header__login">Sign in</span>
                    </Link>
                  </li>
                </ul>
              )}
            </nav>
          </div>
        </div>
      </header>

      <main className="page__main page__main--index">
        <h1 className="visually-hidden">Cities</h1>
        <CitiesList
          cities={CITIES}
          activeCity={activeCity}
          onCityChange={handleCityChange}
        />
        <div className="cities">
          <div className="cities__places-container container">
            <section className="cities__places places">
              <h2 className="visually-hidden">Places</h2>
              <b className="places__found">
                {sortedOffers.length} places to stay in {activeCity}
              </b>
              <SortOptions
                activeSort={activeSort}
                onSortChange={setActiveSort}
              />
              {isOffersLoading && <Spinner />}
              {hasError && !isOffersLoading && (
                <p>
                  Не удалось загрузить предложения. Попробуйте обновить страницу
                  позже.
                </p>
              )}
              {!isOffersLoading && !hasError && (
                <OfferList
                  offers={sortedOffers}
                  onOfferHover={handleOfferHover}
                />
              )}
            </section>
            <div className="cities__right-section">
              <Map city={city} points={points} selectedPoint={selectedPoint} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Home;
