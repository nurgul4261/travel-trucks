import styles from "./CamperCard.module.css";

const CamperCard = ({ camper }) => {
  return (
    <li className={styles.card}>
      {/* Sol taraf: Görsel */}
      <div className={styles.imageWrapper}>
        <img
          src={camper.gallery[0]?.original}
          alt={camper.name}
          className={styles.image}
        />
      </div>

      {/* Sağ taraf: İçerik */}
      <div className={styles.content}>
        <div className={styles.header}>
          <div className={styles.titleRow}>
            <h2 className={styles.name}>{camper.name}</h2>
            <div className={styles.priceRow}>
              <span className={styles.price}>€{camper.price.toFixed(2)}</span>
              <button className={styles.favoriteBtn}>
                {/* Buraya bir kalp ikonu (Lucide-React) gelecek */}❤
              </button>
            </div>
          </div>

          <div className={styles.metaRow}>
            <span className={styles.rating}>
              ⭐ {camper.rating} ({camper.reviews.length} Reviews)
            </span>
            <span className={styles.location}>📍 {camper.location}</span>
          </div>
        </div>

        <p className={styles.description}>{camper.description}</p>

        {/* Özellikler (Kategoriler) */}
        <div className={styles.categories}>
          <span className={styles.badge}>{camper.transmission}</span>
          <span className={styles.badge}>{camper.engine}</span>
          {camper.AC && <span className={styles.badge}>AC</span>}
          {camper.kitchen && <span className={styles.badge}>Kitchen</span>}
        </div>

        <button className="btnBase btnPrimary">Show more</button>
      </div>
    </li>
  );
};

export default CamperCard;
