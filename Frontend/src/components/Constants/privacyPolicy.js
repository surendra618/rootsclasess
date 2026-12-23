// The privacy policy shown at /privacy-policy until an admin saves a custom one.
// It is also the starting text in Admin > Manage Policies. Google Play links to
// this page, so keep the data lists the same as the app's Data safety form.
export const SUPPORT_EMAIL = 'rootsclasses1313@gmail.com';
export const SUPPORT_PHONE = '+91 98775 15330';

export const DEFAULT_PRIVACY = {
  type: 'privacy',
  title: 'Privacy Policy',
  subtitle: 'What data the Roots Classes app and website collect, why we collect it, who handles it and how you can delete it. Our refund and delivery policies are further down this page.',
  badge: 'Roots Classes app and website',
  effectiveDate: '23 December 2026',
  pdfUrl: '',
  supportEmail: SUPPORT_EMAIL,
  supportPhone: SUPPORT_PHONE,
  campusAddress: 'Roots Classes Academic Tower, Ludhiana, Punjab, India',
  highlights: [
    { title: 'We do not sell your data', description: 'Student data is never sold or rented to marketing companies.' },
    { title: 'Delete it any time', description: 'Delete your account in the app or at rootsclasses.in/delete-account.' },
    { title: 'Sent securely', description: 'Data travels between your device and our server over HTTPS.' }
  ],
  sections: [
    {
      number: '01',
      title: 'Who this policy covers',
      tagline: 'Roots Classes app and website',
      content: 'This policy applies to the Roots Classes app (listed on Google Play as "Roots Classes - Learning App") and to the website rootsclasses.in. Both are run by Roots Classes, a coaching institute in Ludhiana, Punjab, India.'
    },
    {
      number: '02',
      title: 'Data we collect',
      tagline: 'What you give us and what is recorded',
      content: '• Account details: your name, email address, mobile number, class, course target and password. Your password is stored only in hashed form.\n• Optional profile details in the app: date of birth, gender and address. The website asks for these when you register there.\n• Profile photo, if you add one on the website.\n• Learning activity: courses you enrol in, course progress, class attendance, test answers, marks and results.\n• Forms you send us, such as scholarship, admission, batch and call-back requests.\n• Payment records for purchases on the website: order number, payment number, amount and date. We never receive your card number, CVV, net banking password or UPI PIN.\n• Technical data: IP address, device or browser type, and identifiers used by the video player and by website analytics.\n\nThe app does not ask for your location, contacts, camera, microphone or files, and it does not show ads.'
    },
    {
      number: '03',
      title: 'How we use your data',
      tagline: 'Only to run our teaching services',
      content: '• To create your account, sign you in and reset your password.\n• To give you courses, video lectures, notes and tests, and to show your results.\n• To answer your questions and contact you about your classes, admission or scholarship.\n• To process payments and keep the records the law requires.\n• To keep our services secure and working, and to understand how the website is used.'
    },
    {
      number: '04',
      title: 'Who handles your data',
      tagline: 'Service providers and third parties',
      content: 'We do not sell or rent personal data. We use these companies to run our services, and they receive only what their part needs:\n• Vercel (hosting) and MongoDB (database).\n• Cloudinary (storage of photos and documents).\n• Google: YouTube plays the video lectures, Google Sign-In is an option on the website, Google Analytics measures website use, and Gmail sends our emails. When you play a lecture, YouTube receives data such as your IP address, device identifiers and what you watch, under the Google Privacy Policy (policies.google.com/privacy).\n• Razorpay (payments on the website).\n\nWe may share a student\'s attendance and results with their parents or guardians. We may also disclose data when the law requires it.'
    },
    {
      number: '05',
      title: 'How long we keep it and how to delete it',
      tagline: 'You can delete your account yourself',
      content: 'We keep your account data until you delete your account.\n• In the app: Profile > Delete Account.\n• On the web: www.rootsclasses.in/delete-account\n• By email: write to ' + SUPPORT_EMAIL + ' from your account\'s email address.\n\nDeleting your account removes your profile, login, test attempts and results, course progress, free enrolments, attendance and scholarship application. If you paid for something, we keep the payment record for as long as tax and accounting law requires. Admission and enquiry forms are separate from your account; email us to have those removed.\n\nYou can see and correct your details in your profile at any time.'
    },
    {
      number: '06',
      title: 'Security',
      tagline: 'How data is protected',
      content: 'Data is encrypted in transit using HTTPS, and passwords are hashed. No system is perfectly secure, so please use a strong password and tell us straight away if you think someone else has used your account.'
    },
    {
      number: '07',
      title: 'Students under 18',
      tagline: 'Parents and guardians',
      content: 'Our courses are for students of Class 8 and above. Students under 18 should use the app and website with the permission of a parent or guardian. Parents and guardians can contact us to see, correct or delete their child\'s data.'
    },
    {
      number: '08',
      title: 'Changes to this policy',
      tagline: 'Updates',
      content: 'If we change this policy, we will post the new version on this page and update the date at the top.'
    },
    {
      number: '09',
      title: 'Fee Refund & Cancellation Policy',
      tagline: 'Standard Guidelines for Course Admissions',
      content: 'Fees once deposited are generally non-refundable and non-transferable after batch orientation. Rare exceptions are evaluated exclusively for verified medical emergencies or family relocation prior to batch start. Approved refunds are settled within 7 to 10 working days via original payment mode.'
    },
    {
      number: '10',
      title: 'Delivery, Shipping & Fulfillment Policy',
      tagline: 'Digital Access & Campus Material Handover',
      content: 'Roots Classes provides educational coaching services. No third-party physical goods parcel shipping is applicable. LMS access is provisioned within 24 hours of verified enrollment, and printed study modules are handed directly to students at our Ludhiana campus.'
    },
    {
      number: '11',
      title: 'Return & Exchange Policy',
      tagline: 'Policy on Educational Services & Digital Content',
      content: 'Because educational coaching and digital courses constitute non-tangible intellectual services, standard goods return policies do not apply. Any printed book with binding defects is exchanged immediately at the campus library.'
    }
  ]
};
