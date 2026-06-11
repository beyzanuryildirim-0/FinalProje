import { useEffect, useState } from "react"


export const Sepetim = () => {
    const [cart, setCart] = useState([])
    useEffect(() => {

        async function verilerigetir() {
            const response = await fetch('http://localhost:3000/cart')
            const data = await response.json()
            console.log(data)
            setCart(data)
        }
        verilerigetir()
    }, [])
    console.log(cart, "ürünler")

const removeFromCart = async (id) => {
  try {
    await fetch(`http://localhost:3000/cart/${id}`, {
      method: "DELETE",
    });
    
    // Silinen ürünü ekrandan anında kaybetmek için state'i güncelliyoruz
    setCart(cart.filter((item) => item.id !== id));
    alert("Ürün sepetten çıkarıldı!");
  } catch (error) {
    console.error("Ürün çıkarılırken bir hata oluştu:", error);
  }
};
// (+) Butonu İçin Miktar Artırma Fonksiyonu
  const increaseQuantity = async (product) => {
    const newQuantity = (product.quantity || 1) + 1;
    try {
      const response = await fetch(`http://localhost:3000/cart/${product.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...product, quantity: newQuantity }),
      });
      if (response.ok) {
        setCart(cart.map(item => item.id === product.id ? { ...item, quantity: newQuantity } : item));
      }
    } catch (error) {
      console.error(error);
    }
  };

  // (-) Butonu İçin Miktar Azaltma Fonksiyonu
  const decreaseQuantity = async (product) => {
    const currentQty = product.quantity || 1;
    if (currentQty <= 1) {
      removeFromCart(product.id);
      return;
    }
    const newQuantity = currentQty - 1;
    try {
      const response = await fetch(`http://localhost:3000/cart/${product.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...product, quantity: newQuantity }),
      });
      if (response.ok) {
        setCart(cart.map(item => item.id === product.id ? { ...item, quantity: newQuantity } : item));
      }
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <div className="max-w-7xl mx-auto px-6 py-6">
      <div className="bg-white rounded-3xl p-8 shadow-sm min-h-[80vh]">
        {/* Üst Bilgi Başlığı */}
        <p className="text-[#3b62cc] text-sm font-medium mb-6">
          Sepetteki toplam ürün sayısı: <span className="font-bold">{cart.length}</span>
        </p>

        {cart.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {cart.map((p) => (
              <div key={p.id} className="border border-gray-100 p-5 rounded-3xl bg-[#f6f5f0] shadow-sm flex flex-col justify-between">
                
                {/* Anasayfadaki gibi Kare Görsel Alanı */}
                <div className="bg-white rounded-2xl p-4 aspect-square flex items-center justify-center overflow-hidden mb-4">
                  <img src={p.image} alt={p.title} className="w-full h-full object-contain mix-blend-multiply" />
                </div>

                {/* Ürün Bilgileri */}
                <div className="mb-4">
                  <h3 className="font-bold text-gray-800 text-sm line-clamp-2 min-h-[40px]">{p.title}</h3>
                  <div className="flex justify-between items-center mt-2">
                    <p className="text-xs text-gray-400">{p.category}</p>
                    <p className="font-extrabold text-[#3b62cc] text-base">
                      {((p.price || 0) * (p.quantity || 1)).toFixed(2)} ₺
                    </p>
                  </div>
                </div>

                {/* Alt Kısım: Adet Kontrolü ve Silme Butonu */}
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-gray-200/50">
                  {/* - / + Sayaç Grubu */}
                  <div className="flex items-center border border-gray-200 rounded-xl bg-white overflow-hidden shadow-sm">
                    <button
                      onClick={() => decreaseQuantity(p)}
                      className="px-2.5 py-1 bg-gray-50 hover:bg-gray-100 text-gray-600 font-bold text-sm transition-colors"
                    >
                      -
                    </button>
                    <span className="px-3 font-semibold text-gray-800 text-sm min-w-[24px] text-center">
                      {p.quantity || 1}
                    </span>
                    <button
                      onClick={() => increaseQuantity(p)}
                      className="px-2.5 py-1 bg-gray-50 hover:bg-gray-100 text-gray-600 font-bold text-sm transition-colors"
                    >
                      +
                    </button>
                  </div>

                  {/* Sil Butonu */}
                  <button
                    onClick={() => removeFromCart(p.id)}
                    className="flex items-center gap-1 border-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-white font-bold py-1 px-3 rounded-xl transition-all text-xs shadow-sm"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-3.5 h-3.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    Sil
                  </button>
                </div>

              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 w-full">
            {/* Basketbol Topu Amblemi */}
            <div className="w-28 h-28 text-[#3b62cc] mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
                <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22ZM12 4C13.2386 5.86438 14 8.08271 14 10.4648C14 10.9942 13.9622 11.5135 13.8894 12.0211C15.0112 11.751 16.1979 11.5369 17.4334 11.3916C18.6669 8.27181 20.9324 5.7288 23.8343 4.16568C22.2599 3.42843 20.4775 3 18.6 3C16.103 3 13.831 4.1415 12.3168 5.92215C12.2125 5.29742 12.1195 4.65487 12.0392 4.00426C12.0261 4.00143 12.0131 3.99863 12 3.99586V4ZM20 12C20 12.4419 19.9482 12.8717 19.851 13.2842C17.9626 13.5186 15.9389 13.8741 13.8437 14.3463C12.9238 16.9458 11.4586 19.2602 9.55938 21.1594C10.334 21.7058 11.1343 22 12 22C14.1506 22 16.1265 21.1491 17.5855 19.7617C16.8906 17.7297 16.6579 15.5411 16.9236 13.3444C18.0645 12.9649 19.102 12.5113 20.009 12.0076C20.003 12.0051 19.997 12.0026 19.991 12H20ZM12 20C10.7614 18.1356 10 15.9173 10 13.5352C10 13.0058 10.0378 12.4865 10.1106 11.9789C8.98884 12.249 7.80211 12.4631 6.56662 12.6084C5.33314 15.7282 3.06762 18.2712 0.165681 19.8343C1.74011 20.5716 3.52254 21 5.4 21C7.89704 21 10.169 19.8585 11.6832 18.0779C11.7875 18.7026 11.8805 19.3451 11.9608 19.9957C11.9739 19.9986 11.9869 20.0014 12 20.0041V20ZM4 12C4 11.5581 4.0518 11.1283 4.14902 10.7158C6.03738 10.4814 8.06109 10.1259 10.1563 9.6537C11.0762 7.05423 12.5414 4.73981 14.4406 2.84062C13.666 2.2942 12.8657 2 12 2C9.84936 2 7.87352 2.85093 6.41449 4.23826C7.10943 6.27027 7.34213 8.45885 7.07638 10.6556C5.93554 11.0351 4.89801 11.4887 3.99104 11.9924C3.997 11.9949 4.00301 11.9974 4.00902 12H4Z"/>
              </svg>
            </div>
            <h2 className="text-3xl font-extrabold text-[#3b62cc] tracking-wide">
              Sepetiniz boş!!!
            </h2>
          </div>
        )}
      </div>
    </div>
  );
};










// removeFromCart=async(İd) silinmek istenen ürünün id değerini alıyor
// method: DELETE sunucuya bu id ye sahip ürünü sepetten tamamen sil isteği gönderiyor
// ÖNEMLİ!!
//  cart.filter(...) ürün veri tabanından silindikten sonra kullanıcının sayfayı yenilemesine gerek kalmadan 
// ekrandan anında kaybolması için sepet listesini günceller . Ekrana da mesaj verir 

// increaseQuantity= async (product) Artırılacak ürünü parametre olarak alır
// const newQuantity=(product.quantity||1)+1 ürünün mevcut adedini bir artırır
// ÖNEMLİ!! method:PUT Sunucudaki o ürünün miktarını yeni adetle günceller.
// cart.map Eğer sunucu işlemi onaylarsa sepet listesibni tarar ve sadece adedi artırılan ürünün miktarını günceller
// decreaseQuantity= async ..... Mantığı adet artırma ile neredeyse aynıdır ancak çok önemli kontrol içerir
// if (currentQty<=1)Eğer ürünün adedi zaten 1 ise kullanıcı tekrar eksi butonuna bastığında 0 olarak değil 
// tamamen ordan silinmesini sağlar 'removeFromCart' fonksiyonunu çağırarak 
// eğer adet 1 den büyükse , adedi 1 eksilterek sunnucuya gönderir ve ekranı günceller

