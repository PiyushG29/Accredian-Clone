"use client";

import { ChangeEvent, FormEvent, useEffect, useMemo, useState } from "react";
import {
  LuBanknote,
  LuBrain,
  LuBriefcase,
  LuChartNoAxesCombined,
  LuChartNoAxesColumnIncreasing,
  LuGlobe,
  LuGraduationCap,
  LuHeadset,
  LuLightbulb,
  LuPresentation,
  LuSettings,
  LuUsers
} from "react-icons/lu";
import { FaFacebook, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa6";
import { FaXTwitter } from "react-icons/fa6";

const navItems = [
  { id: "home", title: "Home" },
  { id: "stats", title: "Stats" },
  { id: "clients", title: "Clients" },
  { id: "accredian-edge", title: "Accredian Edge" },
  { id: "cat", title: "CAT" },
  { id: "how-it-works", title: "How It Works" },
  { id: "faqs", title: "FAQs" },
  { id: "testimonials", title: "Testimonials" }
];

const stats = [
  { text: "10K+", title: "Professionals Trained For Exceptional Career Success" },
  { text: "200+", title: "Sessions Delivered With Unmatched Learning Excellence" },
  { text: "5K+", title: "Active Learners Engaged In Dynamic Courses" }
];

const clients = [
  "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/rel.png",
  "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/hcl.png",
  "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/ibm.png",
  "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/crif.png",
  "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/adp.svg",
  "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/bayer.svg"
];

const domains = [
  { title: "Product & Innovation Hub", icon: "bulb" },
  { title: "Gen-AI Mastery", icon: "brain" },
  { title: "Leadership Elevation", icon: "users" },
  { title: "Tech & Data Insights", icon: "bars" },
  { title: "Operations Excellence", icon: "gear" },
  { title: "Digital Enterprise", icon: "globe" },
  { title: "Fintech Innovation Lab", icon: "card" }
];

const segments = [
  {
    title: "Program Specific",
    description: "Certificate, Executive, Post Graduate Certificate",
    image:
      "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/project-management-v2.webp"
  },
  {
    title: "Industry Specific",
    description: "IT, Healthcare, Retail, Finance, Education, Manufacturing",
    image:
      "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/digital-transformation-v2.webp"
  },
  {
    title: "Topic Specific",
    description: "Machine Learning, Design, Analytics, Cybersecurity, Cloud",
    image:
      "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/data-science-v2.webp"
  },
  {
    title: "Level Specific",
    description: "Senior Leadership, Mid-Career Professionals, Freshers",
    image:
      "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/senior-management-v2.webp"
  }
];

const audiences = [
  {
    title: "Tech Professionals",
    text: "Enhance expertise, embrace tech, drive innovation.",
    icon: "screen-check"
  },
  {
    title: "Non-Tech Professionals",
    text: "Adapt digitally, collaborate in tech environments.",
    icon: "screen-x"
  },
  {
    title: "Emerging Professionals",
    text: "Develop powerful skills for rapid career growth.",
    icon: "cap"
  },
  {
    title: "Senior Professionals",
    text: "Strengthen leadership, enhance strategic decisions.",
    icon: "briefcase"
  }
];

const steps = [
  {
    title: "Skill Gap Analysis",
    description: "Assess team skill gaps and developmental needs.",
    icon: "chart"
  },
  {
    title: "Customized Training Plan",
    description: "Create a tailored roadmap addressing organizational goals.",
    icon: "presentation"
  },
  {
    title: "Flexible Program Delivery",
    description: "Deliver adaptable programs aligned with industry and organizational needs.",
    icon: "monitor-play"
  }
];

const faqGroups = [
  {
    title: "About the Course",
    items: [
      {
        title: "What types of corporate training programs does Accredian offer?",
        content:
          "Accredian provides industry-specific, customizable training programs tailored to meet your organization's unique needs, covering domains like leadership, tech, data, and fintech."
      },
      {
        title: "What domain specializations are available?",
        content:
          "We offer expertise in various domains, including Leadership Development, Tech & Data, Fintech, Digital Business, Product Innovation, Operations Management, and Generative AI."
      }
    ]
  },
  {
    title: "About the Delivery",
    items: [
      {
        title: "Can the courses be customized for specific industries or teams?",
        content:
          "Absolutely! Our programs are fully customizable, including content, format, timing, and industry-specific focus, to align with your organization’s goals."
      },
      {
        title: "Who are the instructors for these programs?",
        content:
          "Our courses are delivered by industry leaders, experienced mentors, and domain experts with real-world insights."
      },
      {
        title: "What formats are the programs delivered in?",
        content:
          "Programs can be delivered in various formats, including online, offline, hybrid, and on-demand, based on your team's preferences and requirements."
      }
    ]
  },
  {
    title: "Miscellaneous",
    items: [
      {
        title: "What is the ideal team size for corporate training?",
        content:
          "Our programs are flexible and can cater to teams of any size, from small groups to large organizational cohorts."
      },
      {
        title: "How do we get started with Accredian?",
        content:
          "Get started with Accredian by contacting us or requesting a quote on our website. Our team will guide you through the process, from skill gap analysis to a custom program tailored to your needs."
      }
    ]
  }
];

const testimonials = [
  {
    name: "ADP",
    logo: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/adp.svg",
    review:
      "We would like to thank Accredian for the wonderful support and the beautiful journey. The team turned our vision into reality with unparalleled dedication, service, and expertise throughout the entire process."
  },
  {
    name: "Bayer",
    logo: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/bayer.svg",
    review:
      "Accredian's commitment to excellence is unmatched. They consistently go the extra mile to ensure our needs are met and exceeded, providing reliable support and high-quality service every step of the way."
  },
  {
    name: "Reliance",
    logo: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/rel.png",
    review:
      "Choosing Accredian for the learning & development of our employees was a beneficial decision. The value derived from the course is immense & their support team is always there to help our employees."
  }
];

const domainOptions = [
  "Product Management",
  "CFO",
  "Data Science",
  "Artificial Intelligence",
  "Human Resource",
  "Strategy & Leadership",
  "General Management",
  "Digital Transformation",
  "Business Management",
  "Finance",
  "Project Management",
  "Senior Management",
  "Cybersecurity"
];

const deliveryOptions = ["Online", "Offline"];

type LeadFormState = {
  name: string;
  email: string;
  phone: string;
  company: string;
  domain: string;
  candidates: string;
  mode: string;
  location: string;
};

const initialLeadFormState: LeadFormState = {
  name: "",
  email: "",
  phone: "",
  company: "",
  domain: "",
  candidates: "",
  mode: "",
  location: ""
};

function AccentText({ children }: { children: React.ReactNode }) {
  return <span className="accent-text">{children}</span>;
}

function Icon({ name }: { name: string }) {
  const common = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.9 };

  switch (name) {
    case "bulb":
      return <LuLightbulb />;
    case "brain":
      return <LuBrain />;
    case "users":
      return <LuUsers />;
    case "bars":
      return <LuChartNoAxesColumnIncreasing />;
    case "gear":
      return <LuSettings />;
    case "globe":
      return <LuGlobe />;
    case "card":
      return <LuBanknote />;
    case "screen-check":
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="12" rx="2" />
          <path d="m9 10 2 2 4-4" />
          <path d="M8 20h8" />
          <path d="M12 16v4" />
        </svg>
      );
    case "screen-x":
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="12" rx="2" />
          <path d="m10 9 4 4" />
          <path d="m14 9-4 4" />
          <path d="M8 20h8" />
          <path d="M12 16v4" />
        </svg>
      );
    case "cap":
      return <LuGraduationCap />;
    case "briefcase":
      return <LuBriefcase />;
    case "chart":
      return <LuChartNoAxesCombined />;
    case "presentation":
      return <LuPresentation />;
    case "monitor-play":
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="12" rx="2" />
          <path d="m11 9 4 2.5-4 2.5Z" />
          <path d="M8 21h8" />
          <path d="M12 17v4" />
        </svg>
      );
    case "support":
      return <LuHeadset />;
    default:
      return null;
  }
}

function SectionHeading({
  title,
  accent,
  subtitle,
  accentSubtitle
}: {
  title: string;
  accent: string;
  subtitle: string;
  accentSubtitle?: string;
}) {
  return (
    <div className="section-heading">
      <h2>
        {title} <AccentText>{accent}</AccentText>
      </h2>
      <p>
        {subtitle}
        {accentSubtitle ? <AccentText>{accentSubtitle}</AccentText> : null}
      </p>
    </div>
  );
}

function EnquiryModal({
  open,
  onClose
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [formState, setFormState] = useState<LeadFormState>(initialLeadFormState);
  const [submitState, setSubmitState] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedbackMessage, setFeedbackMessage] = useState("");

  useEffect(() => {
    if (!open) {
      return;
    }

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const handleFieldChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = event.target;

    setFormState((current) => ({
      ...current,
      [name]: value
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitState("submitting");
    setFeedbackMessage("");

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formState)
      });

      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(result.message || "Unable to submit your enquiry right now.");
      }

      setSubmitState("success");
      setFeedbackMessage("Thanks! Your enquiry has been captured successfully.");
      setFormState(initialLeadFormState);
    } catch (error) {
      setSubmitState("error");
      setFeedbackMessage(
        error instanceof Error ? error.message : "Something went wrong while saving your enquiry."
      );
    }
  };

  if (!open) {
    return null;
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-shell" onClick={(event) => event.stopPropagation()}>
        <div className="modal-image-pane">
          <img
            src="https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/business-v2.webp"
            alt="Business discussion"
          />
        </div>
        <div className="modal-form-pane">
          <div className="modal-header">
            <h3>Enquire Now</h3>
            <button type="button" className="modal-close" aria-label="Close" onClick={onClose}>
              ×
            </button>
          </div>

          <form className="modal-fields" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Enter Name"
              value={formState.name}
              onChange={handleFieldChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Enter Email"
              value={formState.email}
              onChange={handleFieldChange}
              required
            />

            <div className="phone-row">
              <div className="phone-prefix">
                <span className="flag">🇮🇳</span>
                <span>+91</span>
              </div>
              <input
                type="tel"
                name="phone"
                placeholder="Phone number is required"
                value={formState.phone}
                onChange={handleFieldChange}
                required
              />
            </div>

            <input
              type="text"
              name="company"
              placeholder="Enter company name"
              value={formState.company}
              onChange={handleFieldChange}
              required
            />

            <select
              name="domain"
              value={formState.domain}
              onChange={handleFieldChange}
              required
            >
              <option value="">Select Domain</option>
              {domainOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>

            <input
              type="number"
              name="candidates"
              placeholder="Enter No. of candidates"
              value={formState.candidates}
              onChange={handleFieldChange}
              min="1"
              required
            />

            <select
              name="mode"
              value={formState.mode}
              onChange={handleFieldChange}
              required
            >
              <option value="">Select Mode of Delivery *</option>
              {deliveryOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>

            <input
              type="text"
              name="location"
              placeholder="Eg: Gurgaon, Delhi, India"
              value={formState.location}
              onChange={handleFieldChange}
              required
            />

            {feedbackMessage ? (
              <p className={`form-feedback ${submitState}`}>{feedbackMessage}</p>
            ) : null}

            <button type="submit" className="modal-submit" disabled={submitState === "submitting"}>
              {submitState === "submitting" ? "Submitting..." : "Submit"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [activeSection, setActiveSection] = useState("home");
  const [faqGroupIndex, setFaqGroupIndex] = useState(0);
  const [openFaqItem, setOpenFaqItem] = useState(0);
  const [testimonialPage, setTestimonialPage] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);

  const activeFaqGroup = faqGroups[faqGroupIndex];
  const testimonialPages = useMemo(() => [[0, 1], [1, 2]], []);

  useEffect(() => {
    const handleScroll = () => {
      const offset = 160;

      for (const item of navItems) {
        const element = document.getElementById(item.id);

        if (!element) {
          continue;
        }

        const top = element.offsetTop - offset;
        const bottom = top + element.offsetHeight;

        if (window.scrollY >= top && window.scrollY < bottom) {
          setActiveSection(item.id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setOpenFaqItem(0);
  }, [faqGroupIndex]);

  return (
    <main className="desktop-clone">
      <header className="top-nav">
        <div className="site-shell nav-inner">
          <img
            src="https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/logo.webp"
            alt="Accredian"
            className="nav-logo"
          />

          <nav>
            <ul className="nav-links">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={activeSection === item.id ? "active" : undefined}
                  >
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <section id="home" className="hero-section">
        <div className="site-shell">
          <div className="hero-card">
            <div className="hero-copy">
              <h1>
                <span className="hero-line">
                  Next-Gen <AccentText>Expertise</AccentText>
                </span>
                <span className="hero-line">
                  For Your <AccentText>Enterprise</AccentText>
                </span>
              </h1>
              <p>
                Cultivate high-performance
                <br />
                teams through expert learning.
              </p>

              <ul className="hero-points">
                <li>Tailored Solutions</li>
                <li>Industry Insights</li>
                <li>Expert Guidance</li>
              </ul>

              <button className="primary-button" onClick={() => setModalOpen(true)}>
                Enquire Now
              </button>
            </div>

            <div className="hero-media">
              <img
                src="https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/corporate-big-hero-v4.webp"
                alt="Corporate hero"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="stats" className="stats-section">
        <div className="site-shell">
          <SectionHeading
            title="Our"
            accent="Track Record"
            subtitle="The Numbers Behind "
            accentSubtitle="Our Success"
          />

          <div className="stats-grid">
            {stats.map((item, index) => (
              <div key={item.text} className={`stat-card ${index < stats.length - 1 ? "with-divider" : ""}`}>
                <div className="stat-pill">{item.text}</div>
                <p>{item.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="clients" className="clients-section">
        <div className="site-shell">
          <SectionHeading
            title="Our Proven"
            accent="Partnerships"
            subtitle="Successful Collaborations With the "
            accentSubtitle="Industry’s Best"
          />

          <div className="clients-row">
            {clients.map((logo, index) => (
              <div key={logo} className={`client-logo client-${index + 1}`}>
                <img src={logo} alt="" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="accredian-edge" className="edge-section">
        <div className="site-shell">
          <SectionHeading
            title="The"
            accent="Accredian Edge"
            subtitle="Key Aspects of "
            accentSubtitle="Our Strategic Training"
          />

          <div className="edge-illustration">
            <img
              src="https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/accredian-edge-usp-v3.svg"
              alt="Accredian edge"
            />
          </div>
        </div>
      </section>

      <section className="domain-section">
        <div className="site-shell">
          <div className="section-heading">
            <h2>
              Our <AccentText>Domain Expertise</AccentText>
            </h2>
            <p className="segmentation-subcopy">
              <AccentText>Specialized Programs </AccentText>Designed to Fuel Innovation
            </p>
          </div>
          <div className="domain-grid">
            {domains.map((item) => (
              <div
                key={item.title}
                className={`domain-card ${item.title === "Fintech Innovation Lab" ? "wide" : ""}`}
              >
                <div className="domain-icon">
                  <Icon name={item.icon} />
                </div>
                <h3>{item.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="segmentation-section">
        <div className="site-shell">
          <div className="section-heading">
            <h2>
              Tailored <AccentText>Course Segmentation</AccentText>
            </h2>
            <p className="segmentation-subcopy">
              Explore <AccentText>Custom-fit Courses </AccentText>Designed to Address Every Professional Focus
            </p>
          </div>

          <div className="segment-grid">
            {segments.map((item) => (
              <article key={item.title} className="segment-card">
                <img src={item.image} alt={item.title} />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="audience-section">
        <div className="site-shell">
          <div className="audience-card">
            <div className="audience-copy">
              <p>Who Should Join?</p>
              <h2>Strategic Skill Enhancement</h2>
              <img
                src="https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/imagehuman.png"
                alt="Professionals"
              />
            </div>

            <div className="audience-grid">
              {audiences.map((item) => (
                <div key={item.title} className="audience-item">
                  <div className="audience-icon">
                    <Icon name={item.icon} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="cat" className="cat-section">
        <div className="site-shell">
          <SectionHeading
            title="The"
            accent="CAT Framework"
            subtitle="Our Proven Approach to "
            accentSubtitle="Learning Excellence"
          />

          <div className="cat-image">
            <img
              src="https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/catV2.svg"
              alt="CAT framework"
            />
          </div>
        </div>
      </section>

      <section id="how-it-works" className="steps-section">
        <div className="site-shell">
          <div className="section-heading">
            <h2>
              How We <AccentText>Deliver Results</AccentText> That Matter?
            </h2>
          </div>
          <p className="steps-subcopy">
            A Structured Three-Step Approach to <AccentText>Skill Development</AccentText>
          </p>

          <div className="steps-grid">
            {steps.map((item, index) => (
              <article key={item.title} className="step-card">
                <div className="step-index">{index + 1}</div>
                <div className="step-icon">
                  <Icon name={item.icon} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="faqs" className="faq-section">
        <div className="site-shell">
          <SectionHeading
            title="Frequently Asked"
            accent="Questions"
            subtitle=""
            accentSubtitle=""
          />

          <div className="faq-layout">
            <aside className="faq-tabs">
              {faqGroups.map((group, index) => (
                <button
                  key={group.title}
                  className={faqGroupIndex === index ? "active" : undefined}
                  onClick={() => setFaqGroupIndex(index)}
                >
                  {group.title}
                </button>
              ))}
            </aside>

            <div className="faq-items">
              {activeFaqGroup.items.map((item, index) => {
                const open = index === openFaqItem;

                return (
                  <article key={item.title} className="faq-item">
                    <button
                      className={`faq-question ${open ? "open" : ""}`}
                      onClick={() => setOpenFaqItem(open ? -1 : index)}
                    >
                      <span>{item.title}</span>
                      <span className="faq-chevron">{open ? "⌃" : "⌄"}</span>
                    </button>
                    {open ? <p className="faq-answer">{item.content}</p> : null}
                  </article>
                );
              })}

              <div className="faq-cta-wrap">
                <button className="primary-button" onClick={() => setModalOpen(true)}>
                  Enquire Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="testimonials" className="testimonials-section">
        <div className="site-shell">
          <div className="section-heading">
            <h2>
              Testimonials from <AccentText>Our Partners</AccentText>
            </h2>
            <p className="testimonial-subcopy">
              What <AccentText>Our Clients</AccentText> Are Saying
            </p>
          </div>

          <div className="testimonial-grid">
            {testimonialPages[testimonialPage].map((index) => {
              const item = testimonials[index];

              return (
                <article key={`${item.name}-${index}`} className="testimonial-card">
                  <img src={item.logo} alt={item.name} className="testimonial-logo" />
                  <p>"{item.review}"</p>
                </article>
              );
            })}
          </div>

          <div className="testimonial-dots">
            {testimonialPages.map((_, index) => (
              <button
                key={index}
                className={testimonialPage === index ? "active" : undefined}
                aria-label={`Show testimonial page ${index + 1}`}
                onClick={() => setTestimonialPage(index)}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="support-section">
        <div className="site-shell">
          <div className="support-card">
            <div className="support-copy">
              <div className="support-icon">
                <Icon name="support" />
              </div>
              <div>
                <h2>Want to Learn More About Our Training Solutions?</h2>
                <p>Get Expert Guidance for Your Team’s Success!</p>
              </div>
            </div>

            <button className="support-button" onClick={() => setModalOpen(true)}>
              Contact Us <span>›</span>
            </button>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="site-shell">
          <div className="footer-top">
            <div>
              <img
                src="https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/logo.webp"
                alt="Accredian"
                className="footer-logo"
              />
              <div className="footer-socials">
                <a href="https://www.facebook.com/accredianlearn" target="_blank" rel="noreferrer" aria-label="Facebook">
                  <FaFacebook />
                </a>
                <a href="https://www.linkedin.com/company/accredianedu/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <FaLinkedin />
                </a>
                <a href="https://x.com/accredianedu" target="_blank" rel="noreferrer" aria-label="X">
                  <FaXTwitter />
                </a>
                <a href="https://www.instagram.com/accredian_edu" target="_blank" rel="noreferrer" aria-label="Instagram">
                  <FaInstagram />
                </a>
                <a href="https://www.youtube.com/channel/UCE0L_4ADPU2iyKnDJ0xRzyA" target="_blank" rel="noreferrer" aria-label="YouTube">
                  <FaYoutube />
                </a>
              </div>
            </div>

            <div className="footer-cta">
              <button className="primary-button" onClick={() => setModalOpen(true)}>
                Enquire Now
              </button>
              <p>Speak with our Advisor</p>
            </div>
          </div>

          <div className="footer-main">
            <div>
              <h3>Accredian</h3>
              <a href="https://accredian.com/About">About</a>
              <a href="https://blog.accredian.com/">Blog</a>
              <a href="https://accredian.com/whyaccredian">Why Accredian</a>
            </div>

            <div>
              <h3>Contact Us</h3>
              <p>
                Email us: <a href="mailto:enterprise@accredian.com">enterprise@accredian.com</a>
              </p>
              <p>Office Address: 4th Floor, 250, Phase IV, Udyog Vihar, Sector 18, Gurugram, Haryana</p>
            </div>
          </div>

          <p className="footer-bottom">
            © 2026 Accredian A Brand of FullStack Education Pvt Ltd. All Rights Reserved
          </p>
        </div>
      </footer>

      <EnquiryModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </main>
  );
}
