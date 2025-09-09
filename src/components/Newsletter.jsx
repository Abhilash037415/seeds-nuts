import styles from "./Newsletter.module.css";

function Newsletter() {
  return (
    <div className={styles.newsletter_container}>
      <div className={styles.newsletter_box}>
        <div className={styles.news_letter_heading}>
          <h1 className={styles.news_letter_heading_text}>
            Join Our Newsletter
          </h1>
          <div className={styles.newsletter_field}>
            <input type="text" placeholder="Your email address" />
            <button className={styles.newsletter_field_submit}>
              Subscribe Now
            </button>
          </div>
        </div>
        <div className={styles.newsletter_description}>
          <span>
            Subscribe to get updates on new products, special offers, and
            healthy recipies.We respect your privacy, unsubscribe at anytime
          </span>
        </div>
      </div>
    </div>
  );
}

export default Newsletter;
