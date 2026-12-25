import React from 'react';
import StreamDetail from './StreamDetail';
import commerceBg from '../assets/commercebg2.jpeg';

const Commerce = () => {
  const careers = [
    {
      name: "Chartered Accountant (CA)",
      desc: "Manage financial audits, tax filings, and accounting for companies.",
      tags: "📊 Accounts | 📚 CA Foundation",
      link: "/career/ca"
    },
    {
      name: "Business Analyst",
      desc: "Analyze data to help businesses make informed decisions.",
      tags: "📈 Statistics | 🧠 Logic",
      link: "/career/business-analyst"
    },
    {
      name: "Banking Professional",
      desc: "Work in public/private banks as PO, Clerk, or Financial Officer.",
      tags: "🏦 Finance | 📖 Banking Exams",
      link: "/career/banking"
    },
    {
      name: "Company Secretary (CS)",
      desc: "Ensure corporate governance, compliance, and legal filings in firms.",
      tags: "📄 Law | 🧾 CS Foundation",
      link: "/career/cs"
    },
    {
      name: "Investment Banker",
      desc: "Help corporations and governments raise capital and manage financial portfolios.",
      tags: "💰 Finance | 📈 Stock Market",
      link: "/career/investment-banker"
    },
    {
      name: "Actuarial Scientist",
      desc: "Use math and statistics to assess risk in insurance, finance, and other industries.",
      tags: "📊 Math | 🛡️ Insurance",
      link: "/career/actuary"
    }
  ];

  return (
    <StreamDetail 
      title="Commerce Stream Careers" 
      subtitle="Explore top career options in the Commerce field after 10th and 12th." 
      careers={careers} 
      bgImage={commerceBg} 
    />
  );
};

export default Commerce;
