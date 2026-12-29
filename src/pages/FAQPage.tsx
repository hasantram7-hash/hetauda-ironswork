import { useState } from 'react';
import { DetailHero, Heading, container, pad, Icon } from '../components/shared';

const faqs = [
  {
    question: 'Do you have ready-made products for sale?',
    answer: 'We primarily work on a made-to-order basis. While we occasionally have common items in stock, most gates, grills, and structural components are fabricated to the customer exact measurements and specifications.'
  },
  {
    question: 'What information do you need for a quote?',
    answer: 'For an accurate estimate, please provide the type of metalwork (e.g., entrance gate, window grill), approximate dimensions (width x height), your preferred design or reference photo, and the delivery location in Hetauda or nearby.'
  },
  {
    question: 'How long does fabrication usually take?',
    answer: 'Timeline depends on the complexity and quantity. Small items like window grills might take 3-5 days, while larger projects like main gates or steel structures typically take 10-21 days. We will provide a confirmed delivery date when you place your order.'
  },
  {
    question: 'Do you provide installation services?',
    answer: 'Yes, we provide professional installation for all our architectural and structural metalwork in the Hetauda area. Installation terms and costs are included in our final quotation.'
  },
  {
    question: 'Can you work from my own drawings or designs?',
    answer: 'Absolutely. We can fabricate items based on your architectural drawings, hand-drawn sketches, or reference photos you have found online. We will review the design to ensure it is structurally sound before starting.'
  },
  {
    question: 'What materials do you work with?',
    answer: 'We specialize in mild steel, wrought iron, and stainless steel fabrication. We also offer various finishes including primer coating, decorative paint, and powder coating through our local partners.'
  }
];

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className='border-b border-line'>
      <button
        onClick={() => setOpen(!open)}
        className='flex w-full items-center justify-between py-6 text-left'
        aria-expanded={open}
      >
        <span className='text-lg font-bold tracking-tight md:text-xl'>{question}</span>
        <span className={	ransition-transform duration-300 }>
          <Icon name='plus' size={24} />
        </span>
      </button>
      <div 
        className={overflow-hidden transition-all duration-300 ease-in-out }
      >
        <p className='max-w-[70ch] leading-7 text-[#4d5050]'>{answer}</p>
      </div>
    </div>
  );
}

export function FAQPage() {
  return (
    <>
      <DetailHero
        label='FAQ'
        title='Frequently Asked Questions.'
        copy='Find answers to common questions about our custom fabrication services, ordering process, and project timelines.'
        image='shopWork'
      />
      <section className={${container} }>
        <div className='max-w-3xl mx-auto'>
          <Heading 
            tag='General Questions' 
            title='Common Enquiries' 
            copy='If you do not find the answer you are looking for, please contact the workshop directly.'
          />
          <div className='mt-10 border-t border-line'>
            {faqs.map((faq, i) => (
              <FAQItem key={i} {...faq} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}