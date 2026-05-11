import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getCampersThunk, clearItems } from "../../redux/campersSlice";
import CamperCard from "../../components/CamperCard/CamperCard";

const CatalogPage = () => {
  const dispatch = useDispatch();
  const { items, isLoading, hasMore } = useSelector((state) => state.campers);
  const [page, setPage] = useState(1);

  // Sayfa ilk açıldığında veya filtreler değiştiğinde listeyi temizle ve 1. sayfayı çek
  useEffect(() => {
    dispatch(clearItems());
    dispatch(getCampersThunk({ page: 1, limit: 4 }));
  }, [dispatch]);

  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    dispatch(getCampersThunk({ page: nextPage, limit: 4 }));
  };

  return (
    <div className="container">
      <div className="catalog-layout" style={{ display: "flex", gap: "64px" }}>
        {/* Sol Taraf: Filtreler (Henüz boş bırakabiliriz) */}
        <aside style={{ width: "360px" }}>Filtre Bileşeni Buraya Gelecek</aside>

        {/* Sağ Taraf: Karavan Listesi */}
        <main style={{ flex: 1 }}>
          <ul style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            {items.map((camper) => (
              <CamperCard key={camper.id} camper={camper} />
            ))}
          </ul>

          {/* Load More Butonu */}
          {isLoading && <p>Yükleniyor...</p>}

          {hasMore && !isLoading && (
            <button className="btnBase btnOutline" onClick={handleLoadMore}>
              Load More
            </button>
          )}
        </main>
      </div>
    </div>
  );
};

export default CatalogPage;
