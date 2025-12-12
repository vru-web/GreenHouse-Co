import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItemToCart } from "./redux/cartSlice";


export const ProductList = () => {
  const dispatch = useDispatch();
  const handleAddToCart = (product) => {
    dispatch(addItemToCart(product));
  };
  const removeItemFromCart = (id) => {
    dispatch(removeItemFromCart(id));
  };

  const cartItems = useSelector((state) => state.cart.items);
  const isInCart = (product) => cartItems.some((item) => item.id === product.id);

  const products = [
    { id: 1, name: "Snake Plant", category: "Air Purifying", description: "A tough plant with upright leaves that removes toxins from the air and thrives in low light." ,  price: 29, image: "https://myuncommonsliceofsuburbia.com/wp-content/uploads/2023/07/snake-plant-4985304_1280-682x1024.jpg" },
    { id: 2, name: "Spider Plant", category: "Air Purifying", description: "An easy-care plant that produces baby offshoots and helps clean indoor air effectively." , price: 15, image: "https://highlandmoss.com/wp-content/uploads/2025/04/spider-plant-striped-leaves.jpg" },
    { id: 3, name: "Bamboo Palm", category: "Air Purifying", description: "A decorative, lucky plant known to improve air quality and grow well in bright, indirect light.", price: 12, image: "https://www.chhajedgarden.com/cdn/shop/files/healthy-bamboo-palm-compact-pot-indoor.jpg?v=1706075144" },
    { id: 4, name: "Rubber Plant", category: "Air Purifying", description: "A glossy-leaf plant that filters indoor air and can grow into a small indoor tree.", price: 14, image: "https://www.thesill.com/cdn/shop/files/the-sill_ficus_elastica_upcycled-planter_small_cream_1.jpg?v=1764614670&width=1946" },
    { id: 5, name: "Aloe Vera", category: "Succulent", description:"A healing succulent with gel-filled leaves that needs bright light and little water.", price: 9, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKoyr_okbe2Nti0QoeQEmGFcRUfvKNboV7FQ&s" },
    { id: 6, name: "Jade Plant", category: "Succulent", description:"A slow-growing succulent with round leaves, symbolizing good luck and very easy to maintain.", price: 11, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmI6xtvmxcWgo10qC_brs6x6KVUVh-AvFB0g&s" },
    { id: 7, name: "Echeveria", category: "Succulent", description:"A rosette succulent with colorful, fleshy leaves that thrives in bright light.", price: 8, image: "https://www.bhimtalnursery.com/wp-content/uploads/2022/12/Echeveria-Desmetiana-Succulent-Plant-1.jpg" },
    { id: 8, name: "Sedum", category: "Succulent", description:"A hardy succulent with plump leaves that is extremely drought-tolerant.", price: 7, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9lnsPPaPDNzZP_LPzvcPVaqFs8IHMkzHXOA&s" },
    { id: 9, name: "Begonia", category: "Flowering Plants", description:"A decorative plant with bright flowers and patterned leaves that prefers shade.", price: 45, image: "https://www.gardendesign.com/pictures/images/900x705Max/site_3/begonia-surefire-rose-pink-begonia-potted-begonia-proven-winners_15847.jpg" },
    { id: 10, name: "Lavender", category: "Flowering Plants", description:"A fragrant plant with purple blooms known for its calming scent, loving full sun.", price: 39, image: "https://www.gardendesign.com/pictures/images/900x705Max/site_3/sweet-romance-lavender-in-container-proven-winners_18825.jpg" },
    { id: 11, name: "Orchids", category: "Flowering Plants", description:"Elegant plants with long-lasting flowers that prefer bright, indirect light.", price: 34, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmo9UPGmmrTYoyDdM9IMuUdcfR7IBHJYJMFg&s" },
    { id: 12, name: "Roses(potted)", category: "Flowering Plants", description:"Classic flowering plants with colorful, fragrant blooms that need plenty of sunlight.", price: 27, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRe3NwcE44esLdP3ANcmYlgVbsc1c9kB8pSdw&s"},
  ];

  const categories = [...new Set(products.map(p => p.category))];

  return (
    <div className="products">
      <h2>Products</h2>

      {categories.map((category) => (
        <div key={category}>
          <h3 className="producth3">{category}</h3>

          <div className="products-grid">
            {products
              .filter((product) => product.category === category)
              .map((product) => {
                const isInCart = cartItems.some((item) => item.id === product.id);

                return (
                  <div key={product.id} className="product-card">
                    <img src={product.image} alt={product.name} className="product-image" />
                    <h4>{product.name}</h4>
                    <p><b>Description:</b> {product.description}</p>
                    <p><b>Category:</b> {product.category}</p>
                    <p><b>Price:</b> ${product.price}</p>

                    <button
                      onClick={() => handleAddToCart(product)}
                      disabled={isInCart}
                      className={isInCart ? "btn-disabled" : "btn-add"}
                    >
                      {isInCart ? "Added to cart" : "Add to cart"}
                    </button>
                  </div>
                );
              })}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
