import { useState, useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import ReviewsList from '../../components/reviews-list/reviews-list';
import CommentForm from '../../components/comment-form/comment-form';
import Map from '../../components/map/map';
import OfferList from '../../components/offer-list/offer-list';
import Spinner from '../../components/spinner/spinner';
import { AppRoute, AuthorizationStatus } from '../../const';
import { useAppDispatch, useAppSelector } from '../../hooks/use-store';
import { fetchOfferDetailsAction } from '../../store/api-actions';
import { selectActiveOffer, selectAuthorizationStatus, selectIsOfferLoading, selectIsOfferNotFound, selectNearbyOffers, selectReviews, selectUserEmail, } from '../../store/selectors';

function Offer(): JSX.Element {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const [selectedPoint] = useState<string | null>(null);

  const authorizationStatus = useAppSelector(selectAuthorizationStatus);
  const userEmail = useAppSelector(selectUserEmail);

  const activeOffer = useAppSelector(selectActiveOffer);
  const nearbyOffers = useAppSelector(selectNearbyOffers);
  const reviews = useAppSelector(selectReviews);
  const isOfferLoading = useAppSelector(selectIsOfferLoading);
  const isOfferNotFound = useAppSelector(selectIsOfferNotFound);

  useEffect(() => {
    if (id) {
      void dispatch(fetchOfferDetailsAction(id));
    }
  }, [dispatch, id]);

  if (!id || isOfferNotFound) {
    return <Navigate to={AppRoute.NotFound} />;
  }

  if (isOfferLoading || !activeOffer) {
    return <Spinner />;
  }

  const city = activeOffer.city.location;
  const offersNear = nearbyOffers.slice(0, 3);
  const mapOffers = [activeOffer, ...offersNear];
  const points = mapOffers.map(({ id: offerId, location }) => ({
    id: offerId,
    location,
  }));

  return (
    <div className="page">
      <header className="header">
        <div className="container">
          <div className="header__wrapper">
            <div className="header__left">
              <Link className="header__logo-link" to={AppRoute.Home}>
                <img className="header__logo" src="img/logo.svg" alt="6 cities logo" width="81" height="41" />
              </Link>
            </div>
            <nav className="header__nav">
              <ul className="header__nav-list">
                <li className="header__nav-item user">
                  <a className="header__nav-link header__nav-link--profile" href="#">
                    <div className="header__avatar-wrapper user__avatar-wrapper"></div>
                    <span className="header__user-name user__name">
                      {userEmail ?? 'User'}
                    </span>
                    <span className="header__favorite-count">3</span>
                  </a>
                </li>
                <li className="header__nav-item">
                  <a className="header__nav-link" href="#">
                    <span className="header__signout">Sign out</span>
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </header>
      <main className="page__main page__main--property">
        <section className="offer">
          <div className="offer__gallery-container container">
            <div className="offer__gallery">
              {activeOffer.images.map((imageUrl) => (
                <div key={imageUrl} className="offer__image-wrapper">
                  <img
                    className="offer__image"
                    src={imageUrl}
                    alt={activeOffer.title}
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="offer__container container">
            <div className="offer__wrapper">
              {activeOffer.isPremium && (
                <div className="offer__mark">
                  <span>Premium</span>
                </div>
              )}
              <div className="offer__name-wrapper">
                <h1 className="offer__name">{activeOffer.title}</h1>
                <button className="offer__bookmark-button button" type="button">
                  <svg className="offer__bookmark-icon" width="31" height="33">
                    <use xlinkHref="#icon-bookmark"></use>
                  </svg>
                  <span className="visually-hidden">To bookmarks</span>
                </button>
              </div>
              <div className="offer__rating rating">
                <div className="offer__stars rating__stars">
                  <span style={{ width: `${(activeOffer.rating / 5) * 100}%` }} >
                  </span>
                  <span className="visually-hidden">Rating</span>
                </div>
                <span className="offer__rating-value rating__value">
                  {activeOffer.rating}
                </span>
              </div>
              <ul className="offer__features">
                <li className="offer__feature offer__feature--entire">
                  {activeOffer.type}
                </li>
                <li className="offer__feature offer__feature--bedrooms">
                  {activeOffer.bedrooms} Bedrooms
                </li>
                <li className="offer__feature offer__feature--adults">
                  Max {activeOffer.maxAdults} adults
                </li>
              </ul>
              <div className="offer__price">
                <b className="offer__price-value">&euro;{activeOffer.price}</b>
                <span className="offer__price-text">&nbsp;night</span>
              </div>
              <div className="offer__inside">
                <h2 className="offer__inside-title">What&apos;s inside</h2>
                <ul className="offer__inside-list">
                  {activeOffer.goods.map((item) => (
                    <li key={item} className="offer__inside-item">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="offer__host">
                <h2 className="offer__host-title">Meet the host</h2>
                <div className="offer__host-user user">
                  <div
                    className={`offer__avatar-wrapper ${
                      activeOffer.host.isPro
                        ? 'offer__avatar-wrapper--pro'
                        : ''
                    } user__avatar-wrapper`}
                  >
                    <img
                      className="offer__avatar user__avatar"
                      src={activeOffer.host.avatarUrl}
                      width="74"
                      height="74"
                      alt="Host avatar"
                    />
                  </div>
                  <span className="offer__user-name">
                    {activeOffer.host.name}
                  </span>
                  {activeOffer.host.isPro && (
                    <span className="offer__user-status">Pro</span>
                  )}
                </div>
                <div className="offer__description">
                  <p className="offer__text">{activeOffer.description}</p>
                </div>
              </div>
              <section className="offer__reviews reviews">
                <h2 className="reviews__title">
                  Reviews &middot;{' '}
                  <span className="reviews__amount">{reviews.length}</span>
                </h2>
                <ReviewsList reviews={reviews} />
                {authorizationStatus === AuthorizationStatus.Auth && (
                  <CommentForm offerId={activeOffer.id} />
                )}
              </section>
            </div>
          </div>
          <section className="offer__map map">
            <Map city={city} points={points} selectedPoint={selectedPoint} />
          </section>
        </section>
        <div className="container">
          <section className="near-places places">
            <h2 className="near-places__title">
              Other places in the neighbourhood
            </h2>
            <div className="near-places__list places__list">
              <OfferList offers={offersNear} />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default Offer;
