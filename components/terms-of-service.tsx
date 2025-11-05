import {
  ARBITRATION_LOCATION,
  COMPANY_ADDRESS_LINE_1,
  COMPANY_ADDRESS_LINE_2,
  COMPANY_COUNTRY,
  COMPANY_EMAIL,
  COMPANY_NAME,
  GOVERNING_LAW_COUNTRY,
  JURISDICTION_LOCATION,
  TERMS_OF_SERVICE_INTRODUCTION,
  TERMS_OF_SERVICE_LAST_UPDATED,
  TERMS_OF_SERVICE_TITLE,
  WEBSITE_URL,
} from '@/constants'; // Import constants
import Link from 'next/link'; // Import Link

export default function TermsOfService() {
  // Split the introduction text around the placeholder URL
  const introParts = TERMS_OF_SERVICE_INTRODUCTION.split(WEBSITE_URL);

  return (
    <section className="mx-auto max-w-3xl px-4 py-24 text-gray-900 dark:text-white">
      <h1 className="mb-6 text-center font-bold text-4xl">
        {TERMS_OF_SERVICE_TITLE}
      </h1>
      <p className="mb-4">
        <strong>Last Updated:</strong> {TERMS_OF_SERVICE_LAST_UPDATED}
      </p>
      {/* Render intro text with Link component */}
      <p className="mb-6">
        {introParts[0]}
        <Link href={WEBSITE_URL} className="underline">
          {WEBSITE_URL}
        </Link>
        {introParts[1]}
      </p>
      <h2 className="mt-8 mb-4 font-semibold text-2xl">1. Definitions</h2>
      <ul className="mb-6 list-disc pl-6">
        <li className="mb-2">
          <strong>&quot;Client&quot;</strong> refers to any individual or entity
          that engages our Services.
        </li>
        <li className="mb-2">
          <strong>&quot;User&quot;</strong> means any individual or entity that
          uses our Site.
        </li>
        <li className="mb-2">
          <strong>&quot;Content&quot;</strong> includes any data, text, images,
          or other information appearing on the Site.
        </li>
      </ul>
      <h2 className="mt-8 mb-4 font-semibold text-2xl">
        2. Acceptance of Terms
      </h2>
      <p className="mb-6">
        By using our Site or Services, you affirm that you are at least 18 years
        old and capable of forming a binding contract. If you are using our
        Services on behalf of an organization, you represent that you have the
        authority to bind that organization to these Terms.
      </p>
      <h2 className="mt-8 mb-4 font-semibold text-2xl">
        3. Modifications to Terms
      </h2>
      <p className="mb-6">
        We reserve the right to modify these Terms at any time. We will notify
        you of any changes by posting the new Terms on our website. Your
        continued use of the Site or Services after such changes constitutes
        your acceptance of the new Terms.
      </p>
      <h2 className="mt-8 mb-4 font-semibold text-2xl">
        4. Use of the Site and Services
      </h2>
      <h3 className="mt-6 mb-3 font-semibold text-xl">4.1 Eligibility</h3>
      <p className="mb-4">
        You must comply with all applicable laws and regulations to use our Site
        and Services.
      </p>
      <h3 className="mt-6 mb-3 font-semibold text-xl">4.2 License</h3>
      <p className="mb-4">
        We grant you a limited, non-exclusive, non-transferable, revocable
        license to access and use the Site solely for the purpose of learning
        about and engaging with our Services.
      </p>
      <h3 className="mt-6 mb-3 font-semibold text-xl">4.3 Restrictions</h3>
      <p className="mb-2">You agree not to:</p>
      <ul className="mb-6 list-disc pl-6">
        <li className="mb-2">
          Reverse engineer, decompile, or disassemble the Site.
        </li>
        <li className="mb-2">
          Use the Site or Services for any unlawful or unauthorized purpose.
        </li>
        <li className="mb-2">
          Interfere with the security or performance of the Site.
        </li>
        <li className="mb-2">
          Attempt to gain unauthorized access to the Site or its related
          systems.
        </li>
      </ul>
      <h2 className="mt-8 mb-4 font-semibold text-2xl">
        5. Booking and Consultations
      </h2>
      <h3 className="mt-6 mb-3 font-semibold text-xl">5.1 Booking Process</h3>
      <p className="mb-4">
        You must provide accurate and complete information when booking
        consultations or services through our Site. You are responsible for
        ensuring the accuracy of all information provided.
      </p>
      <h3 className="mt-6 mb-3 font-semibold text-xl">
        5.2 Cancellation Policy
      </h3>
      <p className="mb-6">
        If you need to cancel or reschedule a booking, please do so in
        accordance with our cancellation policy, which will be made available to
        you at the time of booking. Failure to adhere to our cancellation policy
        may result in charges.
      </p>
      <h2 className="mt-8 mb-4 font-semibold text-2xl">6. Payment and Fees</h2>
      <h3 className="mt-6 mb-3 font-semibold text-xl">6.1 Service Fees</h3>
      <p className="mb-4">
        Our service fees are as described on our Site or as communicated to you
        during the booking process. We reserve the right to change our fees at
        any time.
      </p>
      <h3 className="mt-6 mb-3 font-semibold text-xl">6.2 Payment Terms</h3>
      <p className="mb-4">
        By providing payment information, you authorize us to charge the
        applicable fees for the Services requested. All fees are non-refundable
        unless otherwise stated in our cancellation policy.
      </p>
      <h3 className="mt-6 mb-3 font-semibold text-xl">6.3 Taxes</h3>
      <p className="mb-6">
        You are responsible for any taxes applicable to your use of the
        Services.
      </p>
      <h2 className="mt-8 mb-4 font-semibold text-2xl">
        7. Intellectual Property
      </h2>
      <p className="mb-6">
        All intellectual property rights in the Site and Content are owned by us
        or our licensors. You agree not to reproduce, modify, distribute, or
        create derivative works from our intellectual property without our prior
        written consent.
      </p>
      <h2 className="mt-8 mb-4 font-semibold text-2xl">8. Content</h2>
      <h3 className="mt-6 mb-3 font-semibold text-xl">8.1 Our Content</h3>
      <p className="mb-4">
        The content on our Site is provided for general information purposes
        only. It is not intended to amount to advice on which you should rely.
        You must obtain professional or specialist advice before taking, or
        refraining from, any action on the basis of the content on our Site.
      </p>
      <h3 className="mt-6 mb-3 font-semibold text-xl">
        8.2 Prohibited Activities
      </h3>
      <p className="mb-2">You agree not to engage in any of the following:</p>
      <ul className="mb-6 list-disc pl-6">
        <li className="mb-2">
          Attempting to infringe any third-party rights through our Site or
          Services.
        </li>
        <li className="mb-2">
          Using our Site or Services for unlawful, defamatory, obscene, or
          otherwise objectionable purposes.
        </li>
        <li className="mb-2">
          Introducing viruses or other harmful components to our systems.
        </li>
      </ul>
      <h2 className="mt-8 mb-4 font-semibold text-2xl">9. Privacy</h2>
      <p className="mb-6">
        Your use of the Site and Services is also governed by our Privacy
        Policy. Please review our Privacy Policy to understand our practices.
      </p>

      <h2 className="mt-8 mb-4 font-semibold text-2xl">10. Termination</h2>
      <h3 className="mt-6 mb-3 font-semibold text-xl">
        10.1 Termination by You
      </h3>
      <p className="mb-4">
        You may cancel scheduled services in accordance with our cancellation
        policy. Once services have been performed, the contract is considered
        complete.
      </p>

      <h3 className="mt-6 mb-3 font-semibold text-xl">
        10.2 Termination by Us
      </h3>
      <p className="mb-4">
        We may terminate or suspend your access to our Site and Services
        immediately, without prior notice or liability, for any reason,
        including if you breach these Terms.
      </p>

      <h3 className="mt-6 mb-3 font-semibold text-xl">
        10.3 Effect of Termination
      </h3>
      <p className="mb-6">
        Upon termination, your right to use the Site and Services will cease.
        Any outstanding payment obligations will remain in effect until
        satisfied.
      </p>

      <h2 className="mt-8 mb-4 font-semibold text-2xl">
        11. Disclaimers and Limitation of Liability
      </h2>
      <h3 className="mt-6 mb-3 font-semibold text-xl">11.1 Disclaimers</h3>
      <p className="mb-4">
        The Site and Services are provided &quot;as is&quot; and &quot;as
        available&quot; without warranties of any kind, either express or
        implied. We do not warrant that the Site will be uninterrupted,
        error-free, or free from harmful components.
      </p>

      <h3 className="mt-6 mb-3 font-semibold text-xl">
        11.2 Limitation of Liability
      </h3>
      <p className="mb-6">
        To the fullest extent permitted by law, we shall not be liable for any
        indirect, incidental, special, consequential, or punitive damages,
        including loss of profits or data, arising out of or related to your use
        of the Site or Services.
      </p>

      <h2 className="mt-8 mb-4 font-semibold text-2xl">12. Indemnification</h2>
      <p className="mb-6">
        You agree to indemnify, defend, and hold harmless {COMPANY_NAME}, its
        affiliates, officers, directors, employees, and agents from and against
        any claims, liabilities, damages, losses, and expenses, including
        reasonable legal fees, arising out of or in any way connected with your
        access to or use of the Site or Services, your violation of these Terms,
        or your infringement of any rights of a third party.
      </p>

      <h2 className="mt-8 mb-4 font-semibold text-2xl">13. Governing Law</h2>
      <p className="mb-6">
        These Terms shall be governed by and construed in accordance with the
        laws of {GOVERNING_LAW_COUNTRY}, without regard to its conflict of law
        principles.
      </p>

      <h2 className="mt-8 mb-4 font-semibold text-2xl">
        14. Dispute Resolution
      </h2>
      <h3 className="mt-6 mb-3 font-semibold text-xl">14.1 Negotiation</h3>
      <p className="mb-4">
        In the event of any dispute arising out of or relating to these Terms or
        the Services, you agree to first attempt to resolve the dispute through
        informal negotiation with us.
      </p>

      <h3 className="mt-6 mb-3 font-semibold text-xl">14.2 Arbitration</h3>
      <p className="mb-4">
        If the dispute cannot be resolved through negotiation, it shall be
        settled by binding arbitration in {ARBITRATION_LOCATION} under the
        applicable arbitration rules. The arbitration shall be conducted in
        English, and judgment on the arbitration award may be entered in any
        court having jurisdiction.
      </p>

      <h3 className="mt-6 mb-3 font-semibold text-xl">
        14.3 Exclusive Jurisdiction
      </h3>
      <p className="mb-6">
        Subject to the arbitration provision above, you agree that any action or
        proceeding arising out of or related to these Terms or the Services
        shall be brought exclusively in the courts of {JURISDICTION_LOCATION}.
      </p>

      <h2 className="mt-8 mb-4 font-semibold text-2xl">15. Severability</h2>
      <p className="mb-6">
        If any provision of these Terms is found to be invalid or unenforceable
        by a court, the remaining provisions will remain in full force and
        effect.
      </p>

      <h2 className="mt-8 mb-4 font-semibold text-2xl">16. Entire Agreement</h2>
      <p className="mb-6">
        These Terms constitute the entire agreement between you and
        {COMPANY_NAME} regarding your use of the Site and Services and supersede
        all prior agreements and understandings, whether written or oral.
      </p>
      <h2 className="mt-8 mb-4 font-semibold text-2xl">17. Contact Us</h2>
      <p className="mb-4">
        If you have any questions about these Terms, please contact us at:
      </p>
      <address className="mb-6 not-italic">
        <p>
          <strong>{COMPANY_NAME}</strong>
        </p>
        <p>{COMPANY_ADDRESS_LINE_1}</p>
        <p>{COMPANY_ADDRESS_LINE_2}</p>
        <p>{COMPANY_COUNTRY}</p>
        <p className="mt-4">
          <strong>Email:</strong>{' '}
          <Link href={`mailto:${COMPANY_EMAIL}`} className="underline">
            {COMPANY_EMAIL}
          </Link>
        </p>
      </address>
    </section>
  );
}
