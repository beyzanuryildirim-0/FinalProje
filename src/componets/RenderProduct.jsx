
export const RenderProduct = ({ oneProduct, allProducts }) => {
  
  const addToCart = async (id) => {
    const product = allProducts.find((p) => p.id === id);
    try {
      await fetch("http://localhost:3000/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(product),
      });
      alert(`${product.title} sepete eklendi!`);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="border border-gray-200 p-3 rounded-2xl bg-white flex flex-col justify-between shadow-sm">
      <div>
        {/* Ürün Görsel Alanı (Gri Oval Bölge) */}
        <div className="w-full h-56 flex items-center justify-center bg-[#eaeaea] rounded-2xl p-4 mb-3">
          <img 
            src={oneProduct.image} 
            alt={oneProduct.title} 
            className="max-h-full max-w-full object-contain mix-blend-multiply" 
          />
        </div>
        
        {/* Ürün Adı */}
        <h3 className="font-bold text-gray-800 text-sm mb-1 truncate px-1">
          {oneProduct.title}
        </h3>
      </div>
      
      {/* Kategori, Fiyat ve Buton Alanı */}
      <div className="mt-2">
        <div className="flex justify-between items-baseline mb-3 px-1">
          <span className="text-xs text-gray-400 font-medium">{oneProduct.category}</span>
          <span className="text-sm font-bold text-[#3b62cc]">{oneProduct.price} ₺</span>
        </div>
        
        <button 
          onClick={() => addToCart(oneProduct.id)} 
          className="w-full border-2 border-[#3b62cc] text-[#3b62cc] hover:bg-[#3b62cc] hover:text-white font-semibold py-1.5 px-4 rounded-xl text-xs transition-colors"
        >
          Ekle
        </button>
      </div>
    </div>
  );
};
// Bu sayfa tek bir ürün kartını ekrana basmaya yarıyor
// oneProduct Ekrana basılacak olan o anki tek bir ürünün bilgileri
// allProducts Sİtedeki tüm ürünlerin listesi 
// const addToCart= async (id) Tıklanan ürünün id değerini alarak çalışır 
// all.products.find......... tüm ürünlerin içinden  bizim tıkladığımız id ye sahip olan ürünü bulur 
// ve product değişkenine atar,
//  method:POST Sunucudaki sepet alanına yeni bir veri eklemek istediğimizi belirtiyor
//  ÖNEMLİ!! body: JSON.stringify(product) bulduğumuz ürünün tüm bilgilerini
// sunucunun anlayacağı JSON formatına çevirip sepet  veritabanına gçnderir
//  alert birnevi bir uyarıdır ama ekranda şık şekilde sonuç uyarısı verir
