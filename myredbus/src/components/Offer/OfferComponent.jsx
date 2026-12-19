import styles from './OfferComponent.module.css';
import { MdOutlineLocalOffer } from "react-icons/md";

export default function OfferComponent({ OfferData }) {
  return (
    <div className={styles.offerContainer}>
      <div className={styles.offerCard}>
        
        <picture className={styles.imageWrapper} aria-hidden="true">
          <source srcSet="" type="image/avif" />
          <source srcSet="" type="image/webp" />
          <source srcSet={OfferData?.imageUrl} type="image/jpeg" />
          <img 
            src={OfferData?.imageUrl} 
            loading="lazy" 
            className={styles.offerImg} 
            alt={OfferData?.title || "Offer image"} 
            width="296" 
            height="200" 
            decoding="async" 
          />
        </picture>

        <div className={styles.topSection} aria-hidden="true">
          <div 
            className={styles.categoryBadge} 
            style={{ backgroundColor: "rgba(0, 0, 0, 0.7)", color: "#ffffff" }}
          >
            <div>{OfferData?.category}</div>
          </div>
        </div>

        <div className={styles.offerTitle} aria-hidden="true">
          {OfferData?.title}
        </div>

        <div className={styles.offerValidity} aria-hidden="true">
          {OfferData?.validity}
        </div>

        <div className={styles.offerCodeContainer}>
          <MdOutlineLocalOffer size={20}/>
          <span>{OfferData?.code}</span>
        </div>

      </div>
    </div>
  );
}
