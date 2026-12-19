import styles from "./Home.module.css";

import { MdSwapHorizontalCircle } from "react-icons/md";
import { FaBus } from "react-icons/fa";
import { FaCalendarDays } from "react-icons/fa6";
import { FaSearch } from "react-icons/fa";
import { FaUser } from "react-icons/fa";
import OfferCarousal from "../../components/Offer/OfferCarousal";
import { Link } from "react-router-dom";
import Faq from "../../components/FAQ/Faq";
function Home() {
  const testimonialData = [
    {
      id: 1,
      text: "Best on-time service with comfortable seats.",
      name: "Amol Bodhare",
      history: "redBus customer since 2015",
    },
    {
      id: 2,
      text: "The driver was very good-natured",
      name: "Debaditya",
      history: "redBus customer since 2018",
    },
    {
      id: 3,
      text: "Bus was clean and the journey was smooth",
      name: "Sachin Bankar",
      history: "redBus customer since 2016",
    },
  ];

const data = {
  "hero_section": {
    "title": "redBus: India’s Leading Online Bus Booking and Train Ticket Booking Platform",
    "description": "redBus is India’s leading bus and train ticket booking platform for over 18 years and 56+ million satisfied users. It offers a seamless online ticket booking experience for millions of people. With 5200+ bus operators and 730000+ routes on redBus, you can easily find buses to your destination. You can check the best price with exclusive discounts and offers when booking train or bus tickets."
  },
  "features_section": [
    {
      "title": "Why Choose redBus for Bus Booking?",
      "subtitle": "Below are some reasons to choose redBus for booking bus tickets.",
      "features": [
        { "title": "Free Cancellation", "description": "Cancel bus tickets without paying cancellation charges." },
        { "title": "Flexi Ticket", "description": "Select a Flexi ticket to modify your travel date at least 8 hours before departure." },
        { "title": "Earn Rewards", "description": "Refer your friend and get INR 100 in your redBus wallet after they complete their first trip." },
        { "title": "Booking for Women", "description": "Access exclusive deals for women travellers, view the number of women on your bus, enjoy priority helplines, and find buses preferred by women." },
        { "title": "Primo Services", "description": "Select top-rated bus operators that offer timely and customer-friendly Primo services." },
        { "title": "24/7 Customer Support", "description": "Receive 24/7 customer service for any assistance related to bookings." },
        { "title": "Instant Refund", "description": "Get an instant refund for cancellation or booking-related issues." },
        { "title": "Live Bus Tracking", "description": "Track your bus in real-time and plan your journey more efficiently." }
      ]
    },
    {
      "title": "Why Choose redRail for Train Ticket Booking?",
      "subtitle": "redRail is one of the most trusted apps for train ticket booking. Here's why:",
      "features": [
        { "title": "IRCTC Authorised partner", "description": "redRail is an authorised IRCTC partner, providing authentic information." },
        { "title": "Free cancellation", "description": "Change of plans? Cancel train tickets without paying cancellation charges." },
        { "title": "Alternate Trip", "description": "Get confirmed tickets or receive a 3X refund on your waitlisted tickets to book an alternate train or bus." },
        { "title": "PNR Status", "description": "Know the current PNR status of your train ticket with instant updates." },
        { "title": "Live Train Status", "description": "redRail lets you check the live train running status, delays, platform number, and boarding station directions." }
      ]
    },
    {
      "title": "How to Book Bus Tickets and Train Tickets Online on redBus?",
      "subtitle": "Below are some simple steps you can follow to book train or bus tickets online on redBus.",
      "features": [
        { "title": "Step 1", "description": "Visit the redBus website or app." },
        { "title": "Step 2", "description": "Select your preferred mode of transport, either bus or train." },
        { "title": "Step 3", "description": "Select your travel date and journey details." },
        { "title": "Step 4", "description": "Search for your preferred bus or train available on your chosen travel date and route." },
        { "title": "Step 5", "description": "Select your preferred boarding or dropping points and enter your contact details." },
        { "title": "Step 7", "description": "Choose from multiple payment options to proceed with the payment process." },
        { "title": "Step 8", "description": "After the successful payment, you will receive a confirmation of your train or bus bookings on your registered email ID or mobile number." }
      ]
    },
    {
      "title": "Exclusive Offers on redBus",
      "subtitle": "redBus provides exclusive offers and deals on bus and train ticket booking for travellers. Additionally, you can also get festive offers on apps or specific to bus operators. All you need to do is check train and bus booking offers on redBus and apply the coupon code mentioned on the website or app to avail the discount. redBus keeps adding new discounts and offers depending on the seasonality, festivals, and other events.",
    }
  ]
};


  return (
    <main className={styles.home}>
      {/* ================= BANNER ================= */}

      <section className={styles.bannerContainer}>
        <picture>
          <source
            media="(max-width: 1023px)"
            srcSet="https://s3.rdbuz.com/Images/responsiveweb/HomeBanner.webp"
          />

          <source
            media="(max-width: 1279px)"
            srcSet="https://s3.rdbuz.com/Images/responsiveweb/HomeBanner.webp"
          />

          <source
            media="(min-width: 1280px)"
            srcSet="https://s3.rdbuz.com/Images/responsiveweb/HomeBanner.webp"
          />

          <img
            src="https://s3.rdbuz.com/Images/responsiveweb/HomeBanner.webp"
            alt=""
            className={styles.bannerImage}
          />
        </picture>

        {/* Banner Text */}

        <h1 className={styles.bannerText}>
          India's No 1 online
          <br />
          bus ticket booking site
        </h1>

        {/* ================= SEARCH BOX ================= */}

        <div className={styles.searchContainer}>
          {/* Search Fields */}

          <div className={styles.searchFields}>
            {/* FROM */}

            <div className={styles.locationSection}>
              <FaBus className={styles.busIcon} />

              <div className={styles.fieldContent}>
                <span>From</span>
                <strong>Bangalore</strong>
              </div>
            </div>

            {/* SWAP */}

            <div className={styles.swapContainer}>
              <MdSwapHorizontalCircle />
            </div>

            {/* TO */}

            <div className={styles.locationSection}>
              <FaBus className={styles.busIcon} />

              <div className={styles.fieldContent}>
                <span>To</span>
                <strong>Coimbatore</strong>
              </div>
            </div>

            {/* DATE */}

            <div className={styles.dateSection}>
              <FaCalendarDays className={styles.calendarIcon} />

              <div className={styles.fieldContent}>
                <span>Date of Journey</span>

                <div className={styles.dateValue}>
                  <strong>20 Sep, 2026</strong>
                </div>
              </div>

              {/* TODAY / TOMORROW */}

              <div className={styles.dateButtons}>
                <button>Today</button>

                <button>Tomorrow</button>
              </div>
            </div>
          </div>

          {/* ================= WOMEN BOOKING ================= */}

          <div className={styles.womenSection}>
            <FaUser className={styles.womenIcon} />

            <div className={styles.womenContent}>
              <span>Booking for women</span>

              <a href="/">Know more</a>
            </div>

            <label className={styles.toggle}>
              <input type="checkbox" />

              <span className={styles.slider}></span>
            </label>
          </div>

          {/* ================= SEARCH BUTTON ================= */}

          <button className={styles.searchButton}>
            <FaSearch />

            <span>Search buses</span>
          </button>
        </div>
      </section>

      {/*=============== Offers==============*/}
      <section>
        <div className={styles.offerHeader}>
          <h2>Offers for you</h2>
          <Link to={"/"}>View More</Link>
        </div>
        <OfferCarousal />
      </section>

      {/*=============== Testimonial==============*/}

      <section className={styles.testimonialsSection}>
        <div className={styles.sectionHeaderContainer}>
          <h2>Testimonials</h2>
          <p className={styles.fadeParagraph}>
            Hear from our satisfied customers in their own words
          </p>
        </div>

        <div className={styles.testimonialsGrid}>
          {testimonialData.map((item) => (
            <div key={item.id} className={styles.testimonialCard}>
              <p className={styles.testimonialText}>{item.text}</p>
              <div className={styles.testimonialAuthorInfo}>
                <p className={styles.authorName}>{item.name}</p>
                <p className={styles.customerSince}>{item.history}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/*=============Details ==================*/}
    <section style={styles.container}>
      <div style={styles.heroSection}>
        <h2 style={styles.heroTitle}>{data.hero_section.title}</h2>
        <p style={styles.heroDescription}>{data.hero_section.description}</p>
      </div>
      
      {data.features_section.map((f)=>(<div style={styles.featuresSection}>
        <h3 style={styles.featuresTitle}>{f.title}</h3>
        <p style={styles.featuresSubtitle}>{f.subtitle}</p>
        
        <ul style={styles.featuresList}>
          {f.features?.map((feature, index) => (
            <li key={index} style={styles.featureItem}>
              <strong>{feature.title}</strong> – {feature.description}
            </li>
          ))}
        </ul>
      </div>))}
    </section>
        
    <section style={styles.container}>
        <h2 style={styles.heroTitle}>Bus Booking redDeals on redBus</h2>
        <p style={styles.heroDescription}>Don't miss out on these incredible offers, book your bus tickets now and travel with convenience and affordability. Hurry, grab the best bus booking deals before they're gone!</p>
        
    </section>
          
    <Faq/>
    </main>
  );
}

export default Home;
