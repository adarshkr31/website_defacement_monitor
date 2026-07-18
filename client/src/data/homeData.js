export const features = [
  {
    id: 1,
    title: "Real-Time Monitoring",
    icon: "🛡",
    description:
      "Continuously monitors websites for unauthorized modifications."
  },
  {
    id: 2,
    title: "Threat Detection",
    icon: "🔍",
    description:
      "Detects malicious scripts, injected code and suspicious changes."
  },
  {
    id: 3,
    title: "Detailed Reports",
    icon: "📊",
    description:
      "Generate monitoring history and website scan reports."
  },
  {
    id: 4,
    title: "Instant Alerts",
    icon: "📧",
    description:
      "Receive notifications whenever changes are detected."
  }
];
import {
  FaGlobe,
  FaDatabase,
  FaSearch,
  FaBell,
} from "react-icons/fa";

export const workingSteps = [
  {
    id: 1,
    title: "Add Website",
    description: "Register the website you want to monitor.",
    icon: FaGlobe,
  },
  {
    id: 2,
    title: "Create Baseline",
    description: "Store the original content and generate a secure hash.",
    icon: FaDatabase,
  },
  {
    id: 3,
    title: "Continuous Scan",
    description: "The system periodically scans and compares website content.",
    icon: FaSearch,
  },
  {
    id: 4,
    title: "Instant Alerts",
    description: "Receive notifications whenever suspicious changes are detected.",
    icon: FaBell,
  },
];
import {
  FaShieldAlt,
  FaBolt,
  FaChartLine,
  FaLock,
} from "react-icons/fa";

export const whyChooseUs = [
  {
    id: 1,
    title: "Real-Time Monitoring",
    description:
      "Continuously monitors your website for unauthorized changes.",
    icon: FaShieldAlt,
  },
  {
    id: 2,
    title: "Fast Detection",
    description:
      "Detects suspicious modifications within minutes of scanning.",
    icon: FaBolt,
  },
  {
    id: 3,
    title: "Detailed Reports",
    description:
      "View complete scan history and change reports.",
    icon: FaChartLine,
  },
  {
    id: 4,
    title: "Secure Architecture",
    description:
      "Uses secure hashing and baseline comparison to identify defacement.",
    icon: FaLock,
  },
];
export const faqs = [
  {
    id: 1,
    question: "What is Website Defacement?",
    answer:
      "Website defacement is an unauthorized modification of a website's content by attackers."
  },
  {
    id: 2,
    question: "How does monitoring work?",
    answer:
      "Our system periodically scans websites, compares them with the stored baseline, and detects suspicious changes."
  },
  {
    id: 3,
    question: "How often are websites scanned?",
    answer:
      "The monitoring interval can be configured by the user, such as every 5, 10, or 30 minutes."
  },
  {
    id: 4,
    question: "Will I receive alerts?",
    answer:
      "Yes. When suspicious modifications are detected, the system generates alerts and displays them on the dashboard."
  }
];