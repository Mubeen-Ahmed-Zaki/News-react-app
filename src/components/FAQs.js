import React, { useState, useEffect } from "react";
import { FaChevronDown, FaChevronUp, FaSearch } from "react-icons/fa";
import "../FAQs.css";

const faqs = [
  {
    question: "How can I search for news?",
    answer: "You can use the search bar in the navbar to find the latest news based on keywords.",
  },
  {
    question: "How often is the news updated?",
    answer: "News is updated every few minutes to keep you up-to-date.",
  },
  {
    question: "Can I save articles for later?",
    answer: "Currently, this feature is in progress. You will be able to bookmark news soon.",
  },
  {
    question: "Does the app support dark mode?",
    answer: "Yes! You can toggle between light and dark mode using the moon/sun button in the navbar.",
  },
];

const FAQs = ({setProgress}) => {

  useEffect(() => {
      // top loading bar (react-top-loading-bar) – optional if provided
      if (setProgress) {
        setProgress(10);
        setTimeout(() => setProgress(55), 300);
        setTimeout(() => setProgress(100), 800);
      }
  }, []);

  const [openIndex, setOpenIndex] = useState(null);
  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="faq-page min-h-screen p-5">
      {/* Header */}
      <div className="text-center mb-5">
        <h1 className="fw-bold text-3xl dark:text-white">Get Help</h1>
        <p className="">
          FAQs, Guides, and Documentation
        </p>
        <div className="d-flex justify-content-center mt-3">
          <div className="input-group w-50 shadow-sm">
            <span className="input-group-text">
              <FaSearch />
            </span>
            <input
              type="text"
              className="form-control"
              placeholder="Search FAQs, News, Guides..."
            />
          </div>
        </div>
      </div>

      <div className="row mt-5">
        {/* Left: FAQ Section */}
        <div className="col-md-8">
          <h3 className="fw-bold mb-3 ">General</h3>
          <div className="list-group">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="list-group-item mb-2 rounded shadow-sm"
              >
                <div
                  className="d-flex justify-content-between align-items-center cursor-pointer"
                  onClick={() => toggleFAQ(index)}
                >
                  <h6 className="mb-0 dark:text-gray-200">{faq.question}</h6>
                  {openIndex === index ? <FaChevronUp /> : <FaChevronDown />}
                </div>
                {openIndex === index && (
                  <p className="mt-2 text-muted">
                    {faq.answer}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right: Quick Links */}
        <div className="col-md-4">
          <h3 className="fw-bold mb-3 dark:text-white">Quick Links</h3>
          <div className="p-3 mb-3 bg-white dark:bg-gray-800 rounded shadow-sm">
            <h6 className="fw-bold ">Join the Community</h6>
            <p className="text-muted dark:text-gray-400">
              Post in our lively forum for quick help with news, or share your
              opinions!
            </p>
          </div>
          <div className="p-3 mb-3 bg-white dark:bg-gray-800 rounded shadow-sm">
            <h6 className="fw-bold dark:text-gray-200">
              Read Documentation & Guides
            </h6>
            <p className="text-muted dark:text-gray-400">
              Learn how to use all features of the News App.
            </p>
          </div>
          <div className="p-3 mb-3 bg-white dark:bg-gray-800 rounded shadow-sm">
            <h6 className="fw-bold dark:text-gray-200">Contact Support</h6>
            <p className="text-muted dark:text-gray-400">
              Need help? Reach out to our support team.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQs;