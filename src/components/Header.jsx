import cartIcon from "../assets/cart.svg";
import styles from "./Header.module.css";

function Header() {
  return (
    <header class={styles.header}>
      <div class={styles.header_container}>
        <div class={styles.heading}>
          <h1 class={styles.Logo_heading}>
            SEEDS <span class={styles.nuts_heading}>& NUTS</span>
          </h1>
          <nav class={styles.navbar}>
            <a href="#">Home</a>
            <a href="#">Products</a>
            <a href="#">About us</a>
            <a href="#">Nutrition</a>
            <a href="#">Contact</a>
          </nav>
        </div>
        <div class={styles.header_buttons}>
          <button class={styles.cart_button}>
            <img src={cartIcon} alt="cart_icon" />
            <span class={styles.cart_count}>0</span>
          </button>
          <button class={styles.signin_button}>Sign in</button>
        </div>
      </div>
    </header>
  );
}

export default Header;
