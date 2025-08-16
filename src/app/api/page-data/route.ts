import { NextResponse } from 'next/server'
import {
  avatar,
  brand,
  innovation,
  onlinePresence,
  creativeMind,
  WebResultTag,
  startupPlan,
  faq,
  achievements,
} from '@/app/types/menu'

const avatarList: avatar[] = [
  {
    image: '/images/home/avatar_1.jpg',
    title: 'Sarah Johnson',
  },
  {
    image: '/images/home/avatar_2.jpg',
    title: 'Olivia Miller',
  },
  {
    image: '/images/home/avatar_3.jpg',
    title: 'Sophia Roberts',
  },
  {
    image: '/images/home/avatar_4.jpg',
    title: 'Isabella Clark',
  },
]

const brandList: brand[] = [
  {
    image: '/images/home/brand/brand-icon-1.svg',
    darkImg: '/images/home/brand/brand-darkicon-1.svg',
    title: 'React',
  },
  {
    image: '/images/home/brand/brand-icon-2.svg',
    darkImg: '/images/home/brand/brand-darkicon-2.svg',
    title: 'Next.js',
  },
  {
    image: '/images/home/brand/brand-icon-3.svg',
    darkImg: '/images/home/brand/brand-darkicon-3.svg',
    title: 'AWS',
  },
  {
    image: '/images/home/brand/brand-icon-4.svg',
    darkImg: '/images/home/brand/brand-darkicon-4.svg',
    title: 'Flutter',
  },
  {
    image: '/images/home/brand/brand-icon-5.svg',
    darkImg: '/images/home/brand/brand-darkicon-5.svg',
    title: 'Node.js',
  },
]

const innovationList: innovation[] = [
  {
    image: '/images/home/innovation/brand.svg',
    title: 'Website\nDevelopment',
    bg_color: 'bg-purple/20',
    txt_color: 'text-purple',
  },
  {
    image: '/images/home/innovation/digitalmarketing.svg',
    title: 'Mobile App\nDevelopment',
    bg_color: 'bg-blue/20',
    txt_color: 'text-blue',
  },
  {
    image: '/images/home/innovation/uiux.svg',
    title: 'Modern &\nAnimated UI',
    bg_color: 'bg-orange/20',
    txt_color: 'text-orange',
  },
  {
    image: '/images/home/innovation/analitics.svg',
    title: 'Backend &\nDatabase',
    bg_color: 'bg-green/20',
    txt_color: 'text-green',
  },
  {
    image: '/images/home/innovation/webdevp.svg',
    title: 'Secure\nDeployment',
    bg_color: 'bg-pink/20',
    txt_color: 'text-pink',
  },
]

const onlinePresenceList: onlinePresence[] = [
  {
    image: '/images/home/onlinePresence/online_img_1.jpg',
    title: 'EcoTech Solutions',
    tag: ['Full-Stack Development', 'E-commerce Platform'],
    link: 'https://www.wrappixel.com/',
  },
  {
    image: '/images/home/onlinePresence/online_img_2.jpg',
    title: 'FinanceFlow',
    tag: ['Mobile App Development', 'Secure Backend'],
    link: 'https://www.wrappixel.com/',
  },
  {
    image: '/images/home/onlinePresence/online_img_3.jpg',
    title: 'MedConnect',
    tag: ['Healthcare Platform', 'Database Management'],
    link: 'https://www.wrappixel.com/',
  },
  {
    image: '/images/home/onlinePresence/online_img_4.jpg',
    title: 'TechStartup Hub',
    tag: ['Animated Website', 'Modern UI/UX'],
    link: 'https://www.wrappixel.com/',
  },
]

const creativeMindList: creativeMind[] = [
  {
    image: '/images/home/creative/creative_img_1.png',
    name: 'Alex Chen',
    position: 'Full-Stack Developer',
    twitterLink: 'https://x.com/',
    linkedinLink: 'https://in.linkedin.com/',
  },
  {
    image: '/images/home/creative/creative_img_2.png',
    name: 'Sarah Johnson',
    position: 'Mobile App Developer',
    twitterLink: 'https://x.com/',
    linkedinLink: 'https://in.linkedin.com/',
  },
  {
    image: '/images/home/creative/creative_img_3.png',
    name: 'Michael Rodriguez',
    position: 'Backend Engineer',
    twitterLink: 'https://x.com/',
    linkedinLink: 'https://in.linkedin.com/',
  },
  {
    image: '/images/home/creative/creative_img_4.png',
    name: 'Emma Thompson',
    position: 'UI/UX Designer',
    twitterLink: 'https://x.com/',
    linkedinLink: 'https://in.linkedin.com/',
  },
]

const WebResultTagList: WebResultTag[] = [
  {
    image: '/images/home/result/creativity.svg',
    name: 'Innovation',
    bg_color: 'bg-purple/20',
    txt_color: 'text-purple',
  },
  {
    image: '/images/home/result/innovation.svg',
    name: 'Security',
    bg_color: 'bg-blue/20',
    txt_color: 'text-blue',
  },
  {
    image: '/images/home/result/strategy.svg',
    name: 'Scalability',
    bg_color: 'bg-orange/20',
    txt_color: 'text-orange',
  },
]

const startupPlanList: startupPlan[] = [
  {
    plan_bg_color: 'bg-pale-yellow',
    text_color: 'text-dark_black',
    descp_color: 'dark_black/60',
    border_color: 'border-dark_black/10',
    plan_name: 'Starter',
    plan_descp: 'Perfect for small businesses and startups. Essential web presence',
    plan_price: '$2500',
    icon_img: '/images/home/startupPlan/white_tick.svg',
    plan_feature: [
      'Modern Website Development',
      'Responsive Design',
      'SEO Optimization',
      'Basic Security Setup',
      '2x Support Calls Per Month',
      'Free Domain & Hosting Setup',
    ],
  },
  {
    plan_bg_color: 'bg-purple_blue',
    text_color: 'text-white',
    descp_color: 'white/60',
    border_color: 'border-white/10',
    plan_name: 'Professional',
    plan_descp: 'Complete software solution for growing businesses and complex projects',
    plan_price: '$5500',
    icon_img: '/images/home/startupPlan/black_tick.svg',
    plan_feature: [
      'Full-Stack Development',
      'Mobile App Development',
      'Advanced Security & Backend',
      'Database Design & Management',
      'Unlimited Support Calls',
      'Deployment & Maintenance',
    ],
  },
]

const faqList: faq[] = [
  {
    faq_que: 'What technologies does OneAxis use?',
    faq_ans:
      'We use modern tech stacks including React, Next.js, Node.js, Python, Flutter, React Native, AWS, and more. We choose the best technology based on your project requirements.',
  },
  {
    faq_que: 'How long does a typical development project take?',
    faq_ans:
      'Project timelines vary based on complexity. Simple websites take 2-4 weeks, mobile apps 6-12 weeks, and complex full-stack applications 3-6 months. We provide detailed timelines during consultation.',
  },
  {
    faq_que: 'Do you provide ongoing support and maintenance?',
    faq_ans:
      'Yes, we provide comprehensive post-launch support including bug fixes, security updates, feature enhancements, and 24/7 monitoring to ensure your application runs smoothly.',
  },
  {
    faq_que: 'Can you help with existing projects or only new ones?',
    faq_ans:
      'We work on both new projects and existing ones. We can optimize, refactor, add features, or completely modernize your current applications and websites.',
  },
  {
    faq_que: 'How do you ensure security in your applications?',
    faq_ans:
      'Security is our priority. We implement industry-standard practices including secure coding, data encryption, authentication protocols, regular security audits, and compliance with data protection regulations.',
  },
  {
    faq_que: 'What is your development process?',
    faq_ans:
      'Our process includes discovery & planning, UI/UX design, development sprints, testing & QA, deployment, and ongoing support. We maintain transparency with regular updates and client collaboration.',
  },
]

const achievementsList: achievements[] = [
  {
    icon: '/images/home/achievement/framer_award.svg',
    dark_icon: '/images/home/achievement/dark_framer_award.svg',
    sub_title: 'Framer Awards',
    title:
      'Celebrated for cutting-edge interaction design and seamless user experiences.',
    year: '2024',
    url: 'https://www.framer.com/@wrap-pixel/',
  },
  {
    icon: '/images/home/achievement/dribble_award.svg',
    dark_icon: '/images/home/achievement/dribble_award.svg',
    sub_title: 'Dribbble Awards',
    title: 'Recognized for creative excellence and innovative design solutions',
    year: '2023',
    url: 'https://www.framer.com/@wrap-pixel/',
  },
  {
    icon: '/images/home/achievement/awward_award.svg',
    dark_icon: '/images/home/achievement/dark_awward_award.svg',
    sub_title: 'awwwards Awards',
    title:
      'Honored with the Best Website Design for creativity, usability, and innovation.',
    year: '2022',
    url: 'https://www.framer.com/@wrap-pixel/',
  },
]


export const GET = async () => {
  return NextResponse.json({
    avatarList,
    brandList,
    innovationList,
    onlinePresenceList,
    creativeMindList,
    WebResultTagList,
    startupPlanList,
    faqList,
    achievementsList,
  });
};
