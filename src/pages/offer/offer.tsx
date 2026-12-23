import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import ReviewsList from '../../components/reviews-list/reviews-list';
import CommentForm from '../../components/comment-form/comment-form';
import Map from '../../components/map/map';
import OfferList from '../../components/offer-list/offer-list';
import Spinner from '../../components/spinner/spinner';
import { AuthorizationStatus, MAX_IMAGES_COUNT, MAX_NEARBY_COUNT } from '../../const';
import { useAppDispatch, useAppSelector } from '../../hooks/use-store';
import { fetchOfferDetailsAction } from '../../store/api-actions';
import { selectActiveOffer, selectAuthorizationStatus, selectIsOfferLoading, selectIsOfferNotFound, selectNearbyOffers, selectReviews, selectHasOfferError, selectLatestReviews } from '../../store/selectors';
import NotFound from '../not-found/not-found';
import Header from '../../components/header/header';
import FavoriteButton from '../../components/favorite-button/favorite-button';
import capitalizeWord from '../../utils/capitalize-word';
import getRatingWidth from '../../utils/get-rating-width';

function Offer(): JSX.Element {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();

  const authorizationStatus = useAppSelector(selectAuthorizationStatus);

  const activeOffer = useAppSelector(selectActiveOffer);
  const nearbyOffers = useAppSelector(selectNearbyOffers);
  const reviews = useAppSelector(selectReviews);
  const isOfferLoading = useAppSelector(selectIsOfferLoading);
  const isOfferNotFound = useAppSelector(selectIsOfferNotFound);
  const hasOfferError = useAppSelector(selectHasOfferError);
  const latestReviews = useAppSelector(selectLatestReviews);

  useEffect(() => {
    if (id) {
      void dispatch(fetchOfferDetailsAction(id));
    }
  }, [dispatch, id]);

  if (!id || isOfferNotFound) {
    return <NotFound />;
  }

  if (hasOfferError) {
    return <p>Не удалось загрузить предложение. Попробуйте обновить страницу позже.</p>;
  }

  if (isOfferLoading || !activeOffer) {
    return <Spinner />;
  }

  const city = activeOffer.city.location;
  const offersNear = nearbyOffers.slice(0, MAX_NEARBY_COUNT);
  const images = activeOffer.images.slice(0, MAX_IMAGES_COUNT);
  const offerType = capitalizeWord(activeOffer.type);

  let bedroomsText = 'Bedrooms';
  let adultsText = 'adults';

  if (activeOffer.bedrooms === 1) {
    bedroomsText = 'Bedroom';
  }

  if (activeOffer.maxAdults === 1) {
    adultsText = 'adult';
  }

  const mapOffers = [activeOffer, ...offersNear];
  const points = mapOffers.map(({ id: offerId, location }) => ({
    id: offerId,
    location,
  }));

  return (
    <div className="page">
      <Header></Header>
      <main className="page__main page__main--offer">
        <section className="offer">
          <div className="offer__gallery-container container">
            <div className="offer__gallery">
              {images.map((imageUrl) => (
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
                <FavoriteButton offerId={activeOffer.id} isFavorite={activeOffer.isFavorite} block="offer" width={31} height={33} />
              </div>
              <div className="offer__rating rating">
                <div className="offer__stars rating__stars">
                  <span style={{ width: getRatingWidth(activeOffer.rating) }} >
                  </span>
                  <span className="visually-hidden">Rating</span>
                </div>
                <span className="offer__rating-value rating__value">
                  {activeOffer.rating}
                </span>
              </div>
              <ul className="offer__features">
                <li className="offer__feature offer__feature--entire">
                  {offerType}
                </li>
                <li className="offer__feature offer__feature--bedrooms">
                  {activeOffer.bedrooms} {bedroomsText}
                </li>
                <li className="offer__feature offer__feature--adults">
                  Max {activeOffer.maxAdults} {adultsText}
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
                <ReviewsList reviews={latestReviews} />
                {authorizationStatus === AuthorizationStatus.Auth && (
                  <CommentForm offerId={activeOffer.id} />
                )}
              </section>
            </div>
          </div>
          <section className="offer__map map">
            <Map city={city} points={points} selectedPoint={activeOffer.id} />
          </section>
        </section>
        <div className="container">
          <section className="near-places places">
            <h2 className="near-places__title">
              Other places in the neighbourhood
            </h2>
            <OfferList offers={offersNear} isNear />
          </section>
        </div>
      </main>
    </div>
  );
}

export default Offer;
