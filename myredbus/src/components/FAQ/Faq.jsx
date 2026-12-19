import { useState } from "react";
import styles from "./Faq.module.css";

export default function Faq() {
  const [selectedIndex, setSelectedIndex] = useState(0);

  /*
   * Global indexes of opened FAQ divs.
   *
   * Example:
   * [1, 10, 8, 6]
   *
   * means FAQ items at indexes
   * 1, 10, 8 and 6 are open.
   */
  const [openIndexes, setOpenIndexes] = useState([]);

  const data = [
    // =====================================================
    // GENERAL
    // =====================================================

    {
      category: "General",

      question: "Can I track the location of my booked bus online?",

      answer:
        "Yes, you can track your bus online by using our bus tracking app feature called “Track My Bus”. This feature allows passengers and their families to track the live bus location. You may follow your bus on a map and use the information to plan your trip to the boarding point and to get off at the correct stop. Family and friends may also check the bus position to schedule pick-ups and ensure safety.",
    },

    {
      category: "General",

      question: "What are the advantages of bus ticket booking with redBus?",

      answer:
        "There are many advantages of booking bus tickets online with redBus. redBus is India’s leading bus ticket booking platform, where you can book private or government-owned buses. redBus allows you to find the different types of buses, choose the preferred bus seats, and find your nearest boarding and dropping points. You can also filter the buses based on timings, like morning, evening, etc.",
    },

    {
      category: "General",

      question: "Why book bus tickets online on redBus?",

      answer:
        "Booking bus tickets online on redBus is increasingly becoming the preferred choice for travellers due to its numerous advantages over traditional methods. With redBus, customers can book their bus tickets effortlessly from the comfort of their homes, avoiding the inconvenience of standing in long lines at bus stations or travel agencies. Online bus booking offers the luxury of comparing different bus schedules and operators and presents various discount offers and exclusive deals, resulting in significant savings. Payment security is another notable feature of online booking, which ensures that your financial information is well-protected against fraud. Additionally, customers can pick their seats, providing a customized travel experience. Online bus booking platforms give real-time updates about any changes in the bus timetable, including delays or cancellations, enabling better planning. The convenience doesn't stop here; travellers can even compare onboard amenities like charging points or snacks, further enhancing the travel experience.",
    },

    {
      category: "General",

      question:
        "Do I need to create an account on the redBus site to book bus ticket?",

      answer:
        "No, you don’t have to create an account on the redBus site to book bus ticket. But it is advisable to make one to accelerate the process next time you want to book bus tickets. Also, redBus has many discounts and bus booking offers that you can easily access if you have an account with us.",
    },

    {
      category: "General",

      question: "Does bus booking online cost me more?",

      answer:
        "Not at all! The bus ticket price is the same as you would get from the bus operator/ counter of any bus ticket agency. redbus reduces the travel budget by comparing the bus ticket prices among various operators, making it a more cost-effective choice. Therefore, online bus booking is increasingly recognized as a more convenient, efficient, and economical mode of securing travel arrangements.",
    },

    {
      category: "General",

      question: "How can I get the discounts on the bus booking?",

      answer:
        "To get a discount on bus booking, please visit https://www.redbus.in/offers and check the available offers. Copy the coupon code and paste it during checkout to avail of the discount.",
    },

    {
      category: "General",

      question: "What's New in Bus Booking on redBus?",

      answer:
        "Primo Bus Ticket: redBus has launched Primo bus services, where passengers can enjoy travelling in high-rated buses with best-in-class services. While looking for bus tickets on the desired route, customers can check the Primo tag to choose this excellent service. From hygiene standards to on-time service and comfort, passengers can benefit from the online bus booking experience from Primo buses.",
    },

    {
      category: "General",

      question: "Can I book a Government bus ticket on redBus?",

      answer:
        "Yes, you can book government bus tickets on redBus. redBus has extended its bus booking services to many RTCs in India. Some of these RTCs are Andhra Pradesh State Road Transport Corporation (APSRTC), Assam State Transport Corporation (ASTC), Bihar State Tourism Development Corporation (BSTDC), Himachal Road Transport Corporation (HRTC), Jammu and Kashmir State Road Transport Corporation (JKSRTC), Kerala RTC, Kadamba Transport Corporation (KTCL), Patiala and the East Punjab States Union (PEPSU), Odisha State Road Transport Corporation (OSRTC), Rajasthan State Road Transport Corporation (RSRTC), South Bengal State Transport Corporation (SBSTC), Uttarakhand Transport Corporation (UTC), West Bengal Transport Corporation WBTC (CTC), North Bengal State Transport Corporation (NBSTC), Chandigarh Transport Undertaking (CTU), Gujarat State Road Transport Corporation (GSRTC), Telangana State Road Transport Corporation (TSRTC), Uttar Pradesh State Road Transport Corporation (UPSRTC).",
    },

    // =====================================================
    // TICKET RELATED
    // =====================================================

    {
      category: "Ticket-related",

      question: "How can I book bus tickets on redBus?",

      answer:
        "Bus ticket Booking is effortless on redBus. To book the bus tickets, go to the main page and enter your source city and destination city in the “From” and “To” fields, respectively. Enter the travel date and hit the search button. Now, you will see the bus list available on the given bus route. You can use the filter option, such as duration, fare, bus type, etc., to rearrange the list accordingly. This makes it easier for customers to book their bus tickets online with redBus.",
    },

    {
      category: "Ticket-related",

      question:
        "Can I change the date of my journey after I have booked bus ticket?",

      answer:
        "Yes, you can change the journey date after booking a bus ticket on redBus by clicking the “Reschedule” icon if your travel plan might get interrupted while booking. Bus operators with the “Reschedule icon” next to it offer rescheduling of the bus ticket in case your initially selected date is not viable for travel.",
    },

    {
      category: "Ticket-related",

      question: "Is it mandatory to take a printout of the ticket?",

      answer:
        "It depends on the bus operator you have booked your online bus tickets with. Even mTickets are available on redBus. For operators that support mTickets, the SMS that is sent to your mobile can be produced at the time of boarding and you will be allowed to travel. For operators that do not support m-Tickets, it is a must to take a printout of the e-ticket and produce it at the time of boarding. The e-ticket is sent to the email ID provided at the time of boarding. To know which operators are m-Ticket-enabled, look for the m-Ticket icon under the m-Ticket column while searching for buses.",
    },

    {
      category: "Ticket-related",

      question: "I've lost my ticket. What should I do now?",

      answer:
        "A copy of the bus ticket would have been sent to you by email when you booked bus ticket online. Please take a printout of that mail and produce it at the time of boarding. If you have not received the ticket e-mail, please call any of our call centers and our executive will resend you a copy by mail.",
    },

    {
      category: "Ticket-related",

      question: "What is an m-Ticket?",

      answer:
        "An m-Ticket is an SMS that is sent to your mobile on booking bus tickets with select private bus operators. This SMS has the TIN number and the PNR number along with other ticket related information. It can be used to board the bus. Please note that not all operators accept mTickets. To know which operators are m-Ticket enabled, look for the mTicket icon under the mTicket column while searching for buses.",
    },

    {
      category: "Ticket-related",

      question: "I didn’t receive my mTicket. Can you resend it?",

      answer:
        "You can generate your mTicket online. To generate m-Ticket online click on the Print/SMS ticket link on the redbus home page on www.redBus.in. Enter your TIN number mentioned on the e-ticket we emailed you. Choose the SMS option and click on Submit. In case you don’t have a copy of the e-ticket either, contact our call center and our executive will assist you.",
    },

    // =====================================================
    // PAYMENT
    // =====================================================

    {
      category: "Payment",

      question:
        "Is it safe to use my credit or debit card to book bus tickets on redBus?",

      answer:
        "Transactions on redBus are very safe. We employ the best-in-class security and the transactions done are secure. Apart from being certified by Verisign, redBus uses Secure Socket Layers (SSL) data encryption. Using SSL ensures that the information exchanged with us is never transmitted unencrypted, thus protecting the information from being viewed by unauthorized individuals.",
    },

    {
      category: "Payment",

      question:
        "Does the owner of the credit card/debit card with which the bus ticket is purchased need to be one of the passengers?",

      answer:
        "Not at all! A passenger can use any debit or credit card to pay for the bus ticket, not necessarily their own. However, please note that the passenger in whose name the ticket is booked should carry a proof of his identity (along with the ticket) at the time of boarding the bus.",
    },

    // =====================================================
    // CANCELLATION & REFUND
    // =====================================================

    {
      category: "Cancellation & Refund",

      question: "Can I cancel my bus ticket online?",

      answer:
        "Yes you can cancel bus tickets online, Most of the tickets can be canceled online. However, there are some bus tickets that can only be canceled through our call center. However please note that the cancellation fee and cancellation period may differ for specific bus services. Please contact any of our executives for cancellation details on any specific service.",
    },

    {
      category: "Cancellation & Refund",

      question: "How can I cancel a bus ticket online?",

      answer:
        "To cancel the bus ticket online, you need to click on the cancellation link provided on our home page. Enter your ticket number and the e-mail ID that was provided at the time of bus booking and click on cancel ticket.",
    },

    {
      category: "Cancellation & Refund",

      question: "How can I reschedule my bus tickets?",

      answer:
        "To reschedule your bus ticket on redBus, follow these steps: Visit https://www.redbus.in/reschedule. Search for your bus ticket by entering your ticket number and registered email ID. Verify your online bus ticket details and select the date to reschedule your journey. Select a bus operator, verify every detail, and make your payment if any difference in bus ticket prices needs to be cleared.",
    },
  ];

  const categories = [...new Set(data.map((item) => item.category))];

  const handleQuestionClick = (index) => {
    setOpenIndexes((prev) => {
      if (prev.includes(index)) {
        return prev.filter((item) => item !== index);
      }

      return [...prev, index];
    });
  };

  return (
    <section className={styles.faqSection}>
      <h3>FAQs related to Bus Tickets Booking</h3>


      <div className={styles.buttonHeaderContainer}>
        {categories.map((category, index) => (
          <span
            key={category}
            className={index === selectedIndex ? styles.SelectedHeader : ""}
            onClick={() => setSelectedIndex(index)}
          >
            {category}
          </span>
        ))}
      </div>


      {categories.map((category, categoryIndex) => (
        <div
          key={category}
          className={styles.categorySection}
          style={{
            display: selectedIndex === categoryIndex ? "block" : "none",
          }}
        >
          {data.map((item, index) => {

            if (item.category !== category) {
              return null;
            }

            const isOpen = openIndexes.includes(index);

            return (
              <div key={index} className={styles.faqItem}>

                <div
                  className={styles.question}
                  onClick={() => handleQuestionClick(index)}
                >
                  <span>{item.question}</span>

                  <span className={isOpen ? styles.arrowOpen : styles.arrow}>
                    ⌄
                  </span>
                </div>

                {isOpen && <div className={styles.answer}>{item.answer}</div>}
              </div>
            );
          })}
        </div>
      ))}
    </section>
  );
}
