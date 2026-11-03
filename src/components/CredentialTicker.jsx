import React from 'react';
import { 
  Building2, 
  School, 
  Users, 
  Coins, 
  ShieldCheck, 
  Database, 
  Award, 
  MapPin, 
  CheckCircle2,
  Sparkles
} from 'lucide-react';

export default function CredentialTicker() {
  const items = [
    { icon: Building2, text: "Alkhidmat Foundation Pakistan", highlight: "Head Office Lahore" },
    { icon: School, text: "3,527 Public Primary Schools", highlight: "Punjab School Meal Programme" },
    { icon: Users, text: "~449,000 Student Beneficiaries", highlight: "South Punjab" },
    { icon: Coins, text: "PKR 6 Billion Project Oversight", highlight: "PMIU-PESRP" },
    { icon: Database, text: "MEAL Hub ERP System", highlight: "Digital Telemetry & ODK" },
    { icon: Award, text: "UN Women Certified", highlight: "Gender-Responsive Evaluation" },
    { icon: ShieldCheck, text: "UNICEF AGORA", highlight: "Results-Based Management (RBM)" },
    { icon: Sparkles, text: "8 Multi-Sector Programmes", highlight: "Standardized MEAL Frameworks" },
    { icon: MapPin, text: "National Assembly & PIPS", highlight: "Public Policy Research" }
  ];

  // Duplicate items array to create seamless infinite marquee loop
  const marqueeItems = [...items, ...items];

  return (
    <div className="hero-ticker-wrapper" aria-label="Professional credentials ticker">
      <div className="ticker-track">
        {marqueeItems.map((item, idx) => {
          const IconComponent = item.icon;
          return (
            <div className="ticker-item" key={idx}>
              <div className="ticker-icon-wrap">
                <IconComponent size={14} />
              </div>
              <div className="ticker-text-wrap">
                <strong className="ticker-primary">{item.text}</strong>
                <span className="ticker-dot">•</span>
                <span className="ticker-secondary">{item.highlight}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
