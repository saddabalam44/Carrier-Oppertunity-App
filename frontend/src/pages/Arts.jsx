import React from 'react';
import StreamDetail from './StreamDetail';
import artsBg from '../assets/artsbg.jpeg';

const Arts = () => {
  const careers = [
    {
      name: "Lawyer",
      desc: "Practice law and fight for justice in courts or corporate firms.",
      tags: "⚖️ Law | 📚 LLB Entrance",
      link: "/career/lawyer"
    },
    {
      name: "Journalist",
      desc: "Report news and stories through print, TV, or digital platforms.",
      tags: "📰 Communication | 🎤 Media",
      link: "/career/journalist"
    },
    {
      name: "Psychologist",
      desc: "Understand human behavior and help people with mental health.",
      tags: "🧠 Psychology | 🏥 Counseling",
      link: "/career/psychologist"
    },
    {
      name: "Graphic Designer",
      desc: "Create stunning visuals and branding for businesses and media.",
      tags: "🎨 Creativity | 💻 Tools",
      link: "/career/designer"
    },
    {
      name: "Fashion Designer",
      desc: "Design clothing and accessories, following or setting new fashion trends.",
      tags: "👗 Styling | 🎨 Creativity",
      link: "/career/fashion-designer"
    },
    {
      name: "Digital Marketer",
      desc: "Manage online brand presence using social media, SEO, and paid advertisements.",
      tags: "📱 Social Media | 💻 Ads",
      link: "/career/digital-marketer"
    }
  ];

  return (
    <StreamDetail 
      title="Arts Stream Careers" 
      subtitle="Explore top career options in the Arts field after 10th and 12th." 
      careers={careers} 
      bgImage={artsBg} 
    />
  );
};

export default Arts;
