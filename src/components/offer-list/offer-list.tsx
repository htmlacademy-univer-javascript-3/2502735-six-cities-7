import { memo } from 'react';
import Card from '../cards/cards';
import { Offer } from '../../types/offer';

type OfferListProps = {
  offers: Offer[];
  onOfferHover?: (offerId: string | null) => void;
};

function OfferList({ offers, onOfferHover }: OfferListProps): JSX.Element {
  //const [, setActiveOfferId] = useState<string | null>(null);
  return (
    <div className="cities__places-list places__list tabs__content">
      {offers.map((offer) => (
        <Card
          key={offer.id}
          offer={offer}
          onMouseEnter={() => onOfferHover?.(offer.id)}
          onMouseLeave={() => onOfferHover?.(null)}
        />
      ))}
    </div>
  );
}

export default memo(OfferList);
