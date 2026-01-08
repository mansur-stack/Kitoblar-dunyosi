import React, { Component } from "react";
import { booksData } from "./data/data.js";
import "./App.css";

export default class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      cart: [],
      search: "",
      minPrice: "",
      maxPrice: "",
      category: "",
      cartOpen: false, // savatcha popup ko‘rinishi
    };
  }

  componentDidMount() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    this.setState({ cart });
  }

  componentDidUpdate(_, prevState) {
    if (prevState.cart !== this.state.cart) {
      localStorage.setItem("cart", JSON.stringify(this.state.cart));
    }
  }

  addToCart = (item) => {
    if (!this.state.cart.find((cartItem) => cartItem.id === item.id)) {
      this.setState({ cart: [...this.state.cart, item] });
    } else {
      alert("Bu kitob savatchada mavjud!");
    }
  };

  removeFromCart = (index) => {
    this.setState({
      cart: this.state.cart.filter((_, i) => i !== index),
    });
  };

  clearCart = () => {
    this.setState({ cart: [] });
  };

  toggleCart = () => {
    this.setState({ cartOpen: !this.state.cartOpen });
  };

  render() {
    const { cart, search, minPrice, maxPrice, category, cartOpen } = this.state;

    const total = cart.reduce((summa, item) => summa + item.price, 0);

    const booksFilter = booksData.filter((item) => {
      const matchSearch = item.title
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchMin = minPrice ? item.price >= parseInt(minPrice) : true;
      const matchMax = maxPrice ? item.price <= parseInt(maxPrice) : true;
      const matchCategory = category ? item.category === category : true;
      return matchSearch && matchMin && matchMax && matchCategory;
    });

    return (
      <div className="container">
        <h2 className="main-title">Ali Books Shop 📚</h2>
        <p className="books-parag">
          1️⃣ Kitob nima beradi? Kitob o‘qish insonda juda ko‘p foydali
          sifatlarni rivojlantiradi: ✅ Tasavvur kuchi oshadi ✅ Vaqtni to‘g‘ri
          sarflash ✅ Nutq va so‘z boyligi ✅ Ingliz, rus va boshqa tillarni
          o‘rganish ✅ Stressni kamaytiradi.
        </p>

        {/* Filters */}
        <div className="filters">
          <input
            type="text"
            value={search}
            placeholder="Kerakli kitob nomini yozing..."
            onChange={(e) => this.setState({ search: e.target.value })}
          />
          <input
            type="number"
            placeholder="Minimal narx"
            value={minPrice}
            onChange={(e) => this.setState({ minPrice: e.target.value })}
          />
          <input
            type="number"
            placeholder="Maksimal narx"
            value={maxPrice}
            onChange={(e) => this.setState({ maxPrice: e.target.value })}
          />
          <select
            value={category}
            onChange={(e) => this.setState({ category: e.target.value })}
          >
            <option value="">Barchasi</option>
            <option value="fantastika">Fantastika</option>
            <option value="tarix">Tarix</option>
            <option value="ilmiy">Ilmiy</option>
          </select>
        </div>

        {/* Kitoblar */}
        <div className="books-layout">
          {booksFilter.length === 0 && <p>Kitob topilmadi...</p>}
          {booksFilter.map((item) => (
            <div className="book-card" key={item.id}>
              <img src={item.image} alt={item.title} />
              <h2 className="book-title">{item.title}</h2>
              <h3 className="book-author">{item.author}</h3>
              <h3 className="book-price">{item.price.toLocaleString()} so'm</h3>
              <button
                className="btn btn-success"
                onClick={() => this.addToCart(item)}
              >
                Qo'shish
              </button>
            </div>
          ))}
        </div>

        {/* Savatcha toggle button */}
        <button className="cart-toggle-btn" onClick={this.toggleCart}>
          🛒 Savatcha ({cart.length})
        </button>

        {/* Savatcha mini modal */}
        {cartOpen && (
          <div className="cart-modal">
            <h3>🛒 Savatcha</h3>
            {cart.length === 0 ? (
              <p>Maxsulot yo'q</p>
            ) : (
              <>
                {cart.map((item, index) => (
                  <div key={index} className="cart-item">
                    <span>{item.title}</span>
                    <span>{item.price.toLocaleString()} so'm</span>
                    <button onClick={() => this.removeFromCart(index)}>
                      ❌
                    </button>
                  </div>
                ))}
                <div className="cart-total">
                  <h4>Jami: {total.toLocaleString()} so'm</h4>
                  <button className="btn btn-primary" onClick={this.clearCart}>
                    Clear All
                  </button>
                  <button
                    className="btn btn-warning"
                    onClick={() => alert("Siz xaridni yakunladingiz!")}
                  >
                    Buy Now
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    );
  }
}
