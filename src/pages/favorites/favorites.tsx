import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import FavoriteCard from '../../components/favorite-card/favorite-card';
import Header from '../../components/header/header';
import Spinner from '../../components/spinner/spinner';
import { AppRoute } from '../../const';
import { useAppDispatch, useAppSelector } from '../../hooks/use-store';
import { changeCity } from '../../store/action';
import { fetchFavoritesAction } from '../../store/api-actions';
import { selectFavorites, selectHasFavoritesError, selectIsFavoritesLoading } from '../../store/selectors';

function Favorites(): JSX.Element {
  const dispatch = useAppDispatch();
  const favorites = useAppSelector(selectFavorites);
  const isFavoritesLoading = useAppSelector(selectIsFavoritesLoading);
  const hasFavoritesError = useAppSelector(selectHasFavoritesError);

  useEffect(() => {
    void dispatch(fetchFavoritesAction());
  }, [dispatch]);

  if (isFavoritesLoading && favorites.length === 0) {
    return <Spinner />;
  }

  if (hasFavoritesError) {
    return <p>Не удалось загрузить избранное. Попробуйте обновить страницу позже.</p>;
  }

  const isEmpty = favorites.length === 0;
  const favoriteCities = Array.from(new Set(favorites.map((offer) => offer.city.name)));

  let pageClassName = 'page';
  let mainClassName = 'page__main page__main--favorites';

  if (isEmpty) {
    pageClassName += ' page--favorites-empty';
    mainClassName += ' page__main--favorites-empty';
  }

  return (
    <div className={pageClassName} style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />

      <main className={mainClassName} style={{ flexGrow: 1 }}>
        <div className="page__favorites-container container">
          {isEmpty && (
            <section className="favorites favorites--empty">
              <h1 className="visually-hidden">Favorites (empty)</h1>
              <div className="favorites__status-wrapper">
                <b className="favorites__status">Nothing yet saved.</b>
                <p className="favorites__status-description">
                  Save properties to narrow down search or plan your future trips.
                </p>
              </div>
            </section>
          )}

          {!isEmpty && (
            <section className="favorites">
              <h1 className="favorites__title">Saved listing</h1>
              <ul className="favorites__list">
                {favoriteCities.map((cityName) => (
                  <li key={cityName} className="favorites__locations-items">
                    <div className="favorites__locations locations locations--current">
                      <div className="locations__item">
                        <Link
                          className="locations__item-link"
                          to={AppRoute.Home}
                          onClick={() => dispatch(changeCity(cityName))}
                        >
                          <span>{cityName}</span>
                        </Link>
                      </div>
                    </div>
                    <div className="favorites__places">
                      {favorites
                        .filter((offer) => offer.city.name === cityName)
                        .map((offer) => <FavoriteCard key={offer.id} offer={offer} />)}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </main>

      <footer className="footer container">
        <Link className="footer__logo-link" to={AppRoute.Home}>
          <img className="footer__logo" src="img/logo.svg" alt="6 cities logo" width="64" height="33" />
        </Link>
      </footer>
    </div>
  );
}

export default Favorites;
