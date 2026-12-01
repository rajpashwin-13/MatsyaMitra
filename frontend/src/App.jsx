
import { useState } from "react";
import "./App.css";

const translations = {
  English: {
    eyebrow: "MADE FOR COASTAL FISH VENDORS",
    tagline: "Your fish business, made easier.",
    intro: "A simple digital companion for small-scale fish sellers across coastal Karnataka.",
    name: "Your name",
    phone: "Mobile number",
    location: "Where do you sell fish?",
    language: "Choose your language",
    button: "Register my business",
    help: "Need help? Ask someone you trust to assist you.",
    namePlaceholder: "Enter your name",
    phonePlaceholder: "10-digit mobile number",
    locationPlaceholder: "e.g. Mangaluru, Malpe, Ullal",
    success: "Your registration was successful!",
    error: "Registration failed. Please try again.",
    features: [
      ["inventory", "Keep track of your fish", "Know how much fish you have available."],
      ["scale", "Record buying and selling", "Keep your daily business records organised."],
      ["chart", "Understand your earnings", "See your sales, expenses and profit."]
    ]
  },

  Kannada: {
    eyebrow: "ಕರಾವಳಿ ಮೀನು ಮಾರಾಟಗಾರರಿಗಾಗಿ",
    tagline: "ನಿಮ್ಮ ಮೀನು ವ್ಯಾಪಾರ, ಈಗ ಇನ್ನಷ್ಟು ಸುಲಭ.",
    intro: "ಕರಾವಳಿ ಕರ್ನಾಟಕದ ಸಣ್ಣ ಮೀನು ಮಾರಾಟಗಾರರಿಗಾಗಿ ಸರಳ ಡಿಜಿಟಲ್ ಸಹಾಯಕ.",
    name: "ನಿಮ್ಮ ಹೆಸರು",
    phone: "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ",
    location: "ನೀವು ಎಲ್ಲಿ ಮೀನು ಮಾರಾಟ ಮಾಡುತ್ತೀರಿ?",
    language: "ನಿಮ್ಮ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    button: "ನನ್ನ ವ್ಯಾಪಾರವನ್ನು ನೋಂದಾಯಿಸಿ",
    help: "ಸಹಾಯ ಬೇಕೇ? ನಿಮಗೆ ತಿಳಿದಿರುವವರ ಸಹಾಯ ಪಡೆಯಿರಿ.",
    namePlaceholder: "ನಿಮ್ಮ ಹೆಸರನ್ನು ನಮೂದಿಸಿ",
    phonePlaceholder: "10 ಅಂಕಿಗಳ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ",
    locationPlaceholder: "ಉದಾ: ಮಂಗಳೂರು, ಮಲ್ಪೆ, ಉಳ್ಳಾಲ",
    success: "ನೋಂದಣಿ ಯಶಸ್ವಿಯಾಗಿದೆ!",
    error: "ನೋಂದಣಿ ವಿಫಲವಾಗಿದೆ. ಮತ್ತೊಮ್ಮೆ ಪ್ರಯತ್ನಿಸಿ.",
    features: [
      ["inventory", "ಮೀನಿನ ದಾಸ್ತಾನು", "ನಿಮ್ಮ ಬಳಿ ಇರುವ ಮೀನಿನ ಪ್ರಮಾಣ ತಿಳಿಯಿರಿ."],
      ["scale", "ಖರೀದಿ ಮತ್ತು ಮಾರಾಟ", "ದಿನನಿತ್ಯದ ವ್ಯಾಪಾರದ ವಿವರಗಳನ್ನು ದಾಖಲಿಸಿ."],
      ["chart", "ಆದಾಯದ ಮಾಹಿತಿ", "ಮಾರಾಟ, ಖರ್ಚು ಮತ್ತು ಲಾಭವನ್ನು ತಿಳಿಯಿರಿ."]
    ]
  },

  Tulu: {
    eyebrow: "COASTAL FISH VENDOR SUPPORT",
    tagline: "Your fish business, made easier.",
    intro: "A simple digital companion for small-scale fish sellers across coastal Karnataka.",
    name: "Your name",
    phone: "Mobile number",
    location: "Where do you sell fish?",
    language: "Choose your language",
    button: "Register my business",
    help: "Tulu translations are being prepared with local speakers.",
    namePlaceholder: "Enter your name",
    phonePlaceholder: "10-digit mobile number",
    locationPlaceholder: "e.g. Mangaluru, Malpe, Ullal",
    success: "Your registration was successful!",
    error: "Registration failed. Please try again.",
    features: [
      ["inventory", "Track your fish", "Know how much fish you have available."],
      ["scale", "Record buying and selling", "Organise your daily business records."],
      ["chart", "Understand your earnings", "See your sales, expenses and profit."]
    ]
  }
};

function FeatureIcon({ type }) {
  const common = {
    width: 25,
    height: 25,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true
  };

  return (
    <svg {...common}>
      {type === "inventory" && (
        <>
          <path d="M3 8.5 12 4l9 4.5-9 4.5-9-4.5Z" />
          <path d="M3 8.5v7L12 20l9-4.5v-7" />
          <path d="M12 13v7" />
        </>
      )}

      {type === "scale" && (
        <>
          <path d="M12 3v3" />
          <path d="M5 7h14" />
          <path d="M7 7 4 14h6L7 7Z" />
          <path d="m17 7-3 7h6l-3-7Z" />
          <path d="M8 19h8" />
          <path d="M12 14v5" />
        </>
      )}

      {type === "chart" && (
        <>
          <path d="M4 19V5" />
          <path d="M4 19h17" />
          <path d="m7 15 4-4 3 2 5-6" />
          <path d="M15 7h4v4" />
        </>
      )}
    </svg>
  );
}

function FishIllustration() {
  return (
    <div className="market-illustration">
      <div className="illustration-sun" />
      <div className="illustration-bird bird-one">⌁</div>
      <div className="illustration-bird bird-two">⌁</div>

      <div className="illustration-scene">
        <div className="fish-basket">
          <svg viewBox="0 0 220 110" width="220" height="110" fill="none">
            <g strokeWidth="2.5" strokeLinejoin="round">
              <path
                d="M27 45 Q60 12 91 39 Q60 65 27 45Z"
                fill="#75B7A3"
                stroke="#236D60"
              />
              <path d="M27 45 12 32 12 58Z" fill="#75B7A3" stroke="#236D60" />
              <circle cx="39" cy="43" r="2.5" fill="#193F36" />

              <path
                d="M106 38 Q138 8 169 39 Q138 69 106 38Z"
                fill="#D9A96B"
                stroke="#95683D"
              />
              <path d="M106 38 91 25 91 51Z" fill="#D9A96B" stroke="#95683D" />
              <circle cx="119" cy="36" r="2.5" fill="#193F36" />

              <path
                d="M40 76 Q110 54 180 76 L165 101 Q110 112 55 101Z"
                fill="#B98251"
                stroke="#855B39"
              />
              <path d="M40 76 Q110 95 180 76" stroke="#855B39" strokeWidth="4" />
              <path d="M58 85 Q110 101 162 85" stroke="#E4B987" />
            </g>
          </svg>
        </div>
      </div>

      <div className="illustration-ground" />

      <div className="illustration-caption">
        <strong>ನಮ್ಮ ಮೀನುಗಾರರು, ನಮ್ಮ ಹೆಮ್ಮೆ</strong>
        <span>Supporting coastal livelihoods</span>
      </div>
    </div>
  );
}

function App() {
  const [language, setLanguage] = useState("Kannada");

  const [formData, setFormData] = useState({
    vendor_name: "",
    phone: "",
    location: "",
    preferred_language: "Kannada"
  });

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [loading, setLoading] = useState(false);

  const t = translations[language];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleLanguageChange = (e) => {
    const selectedLanguage = e.target.value;

    setLanguage(selectedLanguage);

    setFormData({
      ...formData,
      preferred_language: selectedLanguage
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");

    if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      setMessage("Please enter a valid 10-digit Indian mobile number.");
      setMessageType("error");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("http://127.0.0.1:5000/api/vendors", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || t.error);
      }

      setMessage(`${t.success} Vendor ID: ${data.vendor_id}`);
      setMessageType("success");

      setFormData({
        vendor_name: "",
        phone: "",
        location: "",
        preferred_language: language
      });
    } catch (error) {
      setMessage(error.message || t.error);
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-icon">
            <svg viewBox="0 0 40 40" width="30" height="30" fill="none">
              <path
                d="M7 14 Q15 6 23 14 Q29 20 34 14"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <path
                d="M7 23 Q15 15 23 23 Q29 29 34 23"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <path
                d="M7 31 Q15 23 23 31"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <span>
            Matsya<span className="brand-highlight">Mitra</span>
          </span>
        </div>

        <div className="topbar-right">
          <span className="coastal-label">
            COASTAL LIVELIHOOD SUPPORT
          </span>

          <select
            className="language-switch"
            value={language}
            onChange={handleLanguageChange}
            aria-label="Choose language"
          >
            <option value="Kannada">ಕನ್ನಡ</option>
            <option value="Tulu">Tulu</option>
            <option value="English">English</option>
          </select>
        </div>
      </header>

      <main className="main-layout">
        <section className="welcome-panel">
          <div className="eyebrow">{t.eyebrow}</div>

          <h1>
            {t.tagline}
          </h1>

          <p className="intro-text">{t.intro}</p>

          <FishIllustration />

          <div className="feature-list">
            {t.features.map(([icon, title, description]) => (
              <div className="feature" key={title}>
                <div className="feature-icon">
                  <FeatureIcon type={icon} />
                </div>

                <div className="feature-content">
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="registration-card">
          <div className="card-heading">
            <span className="eyebrow">ಮೊದಲ ಹೆಜ್ಜೆ · GET STARTED</span>

            <h2>ನೋಂದಣಿ / Registration</h2>

            <p>Let's get your fish business set up.</p>
          </div>

          <form onSubmit={handleSubmit}>
            <label htmlFor="vendor_name">{t.name}</label>

            <input
              id="vendor_name"
              name="vendor_name"
              value={formData.vendor_name}
              onChange={handleChange}
              placeholder={t.namePlaceholder}
              autoComplete="name"
              required
            />

            <label htmlFor="phone">{t.phone}</label>

            <input
              id="phone"
              name="phone"
              type="tel"
              inputMode="numeric"
              maxLength="10"
              value={formData.phone}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  phone: e.target.value.replace(/\D/g, "").slice(0, 10)
                })
              }
              placeholder={t.phonePlaceholder}
              autoComplete="tel-national"
              required
            />

            <label htmlFor="location">{t.location}</label>

            <input
              id="location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder={t.locationPlaceholder}
              autoComplete="address-level2"
              required
            />

            <label htmlFor="preferred_language">{t.language}</label>

            <select
              id="preferred_language"
              name="preferred_language"
              value={formData.preferred_language}
              onChange={handleLanguageChange}
            >
              <option value="Kannada">ಕನ್ನಡ — Kannada</option>
              <option value="Tulu">ತುಳು — Tulu</option>
              <option value="English">English</option>
            </select>

            <button type="submit" disabled={loading}>
              {loading ? "Please wait..." : `${t.button} →`}
            </button>

            {message && (
              <div
                className={`form-message ${messageType}`}
                role="status"
                aria-live="polite"
              >
                {message}
              </div>
            )}
          </form>

          <div className="privacy-note">
            <svg viewBox="0 0 24 24" width="17" height="17" fill="none">
              <rect x="4" y="10" width="16" height="11" rx="2"
                stroke="currentColor" strokeWidth="1.6" />
              <path d="M8 10V7a4 4 0 0 1 8 0v3"
                stroke="currentColor" strokeWidth="1.6" />
            </svg>

            <span>
              Your details are used to set up your MatsyaMitra account.
            </span>
          </div>

          <p className="help-text">{t.help}</p>
        </section>
      </main>

      <footer className="footer">
        <span>MATSYA MITRA</span>
        <span>Built for the people who keep our coastal communities thriving.</span>
      </footer>
    </div>
  );
}

export default App;


