// Contact and policy pages. Each key is the page address, e.g. /refunds/.
// The client must approve the wording before changes go live.
import { site } from './site.js';

const reach = `Call ${site.phone} or email ${site.email}.`;

export const policies = {
  contact: {
    title: 'Contact us',
    intro: 'Call or email us about an order, a custom size or a project.',
    blocks: [
      ['Phone', site.phone],
      ['Email', site.email],
      ['Address', site.address],
      ['Business', `${site.name} is a proprietorship owned by ${site.owner}.`],
      ['Complaints', `Write to ${site.owner}, proprietor, at ${site.email} or call ${site.phone}.`],
    ],
  },
  shipping: {
    title: 'Shipping and delivery',
    intro: 'Furniture is delivered anywhere in India. Delivery is included in the price.',
    blocks: [
      ['Where we deliver', 'All over India.'],
      ['Delivery charge', 'None. The price shown on a furniture product includes delivery.'],
      ['Delivery time', 'Each piece is made for you. It takes 5 to 7 days from the time your order is confirmed. If we expect a delay, we will call you.'],
      ['Confirming your order', 'After you order, we call you to confirm the size, finish and delivery address.'],
      ['Industrial work', 'Delivery, fitting and time are agreed in the quote for each project.'],
    ],
  },
  refunds: {
    title: 'Cancellation and refunds',
    intro: 'Cancel within 24 hours of ordering and get a full refund.',
    blocks: [
      ['Within 24 hours', `You can cancel up to 24 hours after placing your order and get a full refund. ${reach}`],
      ['After 24 hours', 'We cannot cancel the order, because each piece is custom made for you and work has started.'],
      ['Damaged or wrong item', `Record a video that clearly shows the problem and contact us. ${reach} We will fix it free of charge. If it cannot be fixed, we will replace it or refund you.`],
      ['How refunds are paid', 'Refunds go back to the payment method you used. They usually arrive 5 to 7 working days after we start the refund.'],
      ['Your rights', 'Nothing here reduces your rights under Indian consumer law.'],
    ],
  },
  terms: {
    title: 'Terms and conditions',
    intro: `These terms apply when you use this website or order from ${site.name}.`,
    blocks: [
      ['Who we are', `${site.name}, a proprietorship owned by ${site.owner}. ${site.address}.`],
      ['Products', 'Furniture is made to order. Pictures show the design, so small details can differ. We confirm the size and finish with you on call before we start.'],
      ['Prices', 'Furniture prices are in Indian rupees and include taxes and delivery in India. Industrial work is priced by quote.'],
      ['Payment', 'Online payments are handled by Razorpay. We do not see or store your card or bank details.'],
      ['Cancellation and delivery', 'See our Cancellation and refunds page and our Shipping and delivery page.'],
      ['Law', 'Indian law applies to these terms.'],
    ],
  },
  privacy: {
    title: 'Privacy policy',
    intro: 'We only collect what we need to handle your order or enquiry.',
    blocks: [
      ['What we collect', 'Your name, email and phone number from the order form, and the product you asked about. We ask for your delivery address on call.'],
      ['How we use it', 'To contact you, make and deliver your order, and keep business and tax records. We do not sell your details.'],
      ['Who handles it', 'Orders are stored with Google (Sheets and Gmail). Online payments are handled by Razorpay. The website is hosted by Netlify and uses fonts from Google. Your name, phone number and address are shared with whoever delivers your order.'],
      ['Your choices', `You can ask to see, correct or delete your details. ${reach} We may have to keep some records for tax.`],
    ],
  },
};
