import { Button } from "../componets/Button"
import { useEffect, useState } from "react"
export const Anasayfa = () => {
  const [total, setTotal] = useState(0);

  useEffect(() => {
    fetch("http://localhost:3000/products")
      .then(res => res.json())
      .then(data => setTotal(data.length))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 py-6">
      <div className="bg-white rounded-3xl p-8 shadow-sm min-h-[80vh]">
        {/* Görseldeki Ürün Sayısı Alanı */}
        <p className="text-[#3b62cc] text-sm font-medium mb-6">
          Toplam ürün sayısı: <span className="font-bold">{total}</span>
        </p>
        
       
        <Button />
      </div>
    </div>
  );
};
















// useState verileri saklamak için
// useEffect sayfa yüklendiğinde bir işlem çalıştırmak için
//total toplam ürün sayısını tutmak için bir hafıza alanı
//  setTotal değeri güncellemek için kullanılan fonksiyon

 







 
  
  
