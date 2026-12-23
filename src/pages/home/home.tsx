import { useState, useCallback, useMemo } from 'react';
import CitiesList from '../../components/cities-list/cities-list';
import OfferList from '../../components/offer-list/offer-list';
import Spinner from '../../components/spinner/spinner';
import SortOptions from '../../components/sort-options/sort-options';
import Map from '../../components/map/map';
import { CITIES, SortType } from '../../const';
import { useAppDispatch, useAppSelector } from '../../hooks/use-store';
import { changeCity } from '../../store/action';
import { makeSelectSortedCityOffers, selectCity, selectCityOffers, selectHasError, selectIsOffersLoading, selectOffers } from '../../store/selectors';
import Header from '../../components/header/header';
import MainEmpty from '../../components/main-empty/main-empty';

function Home(): JSX.Element {
  const dispatch = useAppDispatch();
  const activeCity = useAppSelector(selectCity);
  const offers = useAppSelector(selectOffers);
  const cityOffers = useAppSelector(selectCityOffers);
  const isOffersLoading = useAppSelector(selectIsOffersLoading);
  const hasError = useAppSelector(selectHasError);

  const [activeSort, setActiveSort] = useState<SortType>(SortType.Popular);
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

  const isEmpty = !isOffersLoading && !hasError && sortedOffers.length === 0;

  let placesText = 'places';

  if (sortedOffers.length === 1) {
    placesText = 'place';
  }

  let mainClassName = 'page__main page__main--index';

  if (isEmpty) {
    mainClassName += ' page__main--index-empty';
  }

  return (
    <div className="page page--gray page--main">
      <Header></Header>

      <main className={mainClassName}>
        <h1 className="visually-hidden">Cities</h1>
        <CitiesList
          cities={CITIES}
          activeCity={activeCity}
          onCityChange={handleCityChange}
        />
        {isEmpty && <MainEmpty city={activeCity} />}
        {!isEmpty && (
          <div className="cities">
            <div className="cities__places-container container">
              <section className="cities__places places">
                <h2 className="visually-hidden">Places</h2>
                <b className="places__found">
                  {sortedOffers.length} {placesText} to stay in {activeCity}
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
                {city && (
                  <section className="cities__map map">
                    <Map city={city} points={points} selectedPoint={selectedPoint} />
                  </section>
                )}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default Home;
