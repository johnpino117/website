import {
  COMPANY_ADDRESS_LINE_1,
  COMPANY_ADDRESS_LINE_2,
  COMPANY_COUNTRY,
  COMPANY_EMAIL,
  COMPANY_NAME,
  PRIVACY_POLICY_INTRODUCTION,
  PRIVACY_POLICY_LAST_UPDATED,
  PRIVACY_POLICY_TITLE,
  WEBSITE_URL,
} from '@/constants'; // Import constants
import Link from 'next/link'; // Import Link

export default function PrivacyPolicy() {
  // Split the introduction text around the placeholder URL
  const introParts = PRIVACY_POLICY_INTRODUCTION.split(WEBSITE_URL);

  return (
    <section className="mx-auto max-w-3xl px-4 py-24 text-gray-900 dark:text-white">
      <h1 className="mb-6 text-center font-bold text-4xl">
        {PRIVACY_POLICY_TITLE}
      </h1>
      <p className="mb-4">
        <strong>Last Updated:</strong> {PRIVACY_POLICY_LAST_UPDATED}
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
          <strong>&quot;Personal Data&quot;</strong> refers to any information
          relating to an identified or identifiable natural person.
        </li>
        <li className="mb-2">
          <strong>&quot;Processing&quot;</strong> means any operation or set of
          operations performed on Personal Data, whether or not by automated
          means.
        </li>
        <li className="mb-2">
          <strong>&quot;Data Controller&quot;</strong> refers to {COMPANY_NAME},
          responsible for determining the purposes and means of Processing your
          Personal Data.
        </li>
        <li className="mb-2">
          <strong>&quot;Data Processor&quot;</strong> refers to any third party
          that processes Personal Data on behalf of {COMPANY_NAME}.
        </li>
      </ul>

      <h2 className="mt-8 mb-4 font-semibold text-2xl">
        2. Information We Collect
      </h2>
      <h3 className="mt-6 mb-3 font-semibold text-xl">2.1 Personal Data</h3>
      <p className="mb-4">
        We may collect and process the following types of Personal Data:
      </p>
      <ul className="mb-6 list-disc pl-6">
        <li className="mb-2">
          <strong>Contact Information:</strong> Name, email address, phone
          number, postal address.
        </li>
        <li className="mb-2">
          <strong>Booking Information:</strong> Details provided when scheduling
          consultations or appointments through our booking system.
        </li>
        <li className="mb-2">
          <strong>Usage Data:</strong> Information about how you use our Site,
          including log data, IP address, browser type, and operating system.
        </li>
        <li className="mb-2">
          <strong>Correspondence:</strong> Communications with our team via
          email, contact forms, or other channels.
        </li>
      </ul>

      <h3 className="mt-6 mb-3 font-semibold text-xl">2.2 Non-Personal Data</h3>
      <p className="mb-6">
        We may collect non-personal data that does not identify you directly,
        such as aggregated usage statistics and anonymous information.
      </p>

      <h3 className="mt-6 mb-3 font-semibold text-xl">
        2.3 Cookies and Tracking Technologies
      </h3>
      <p className="mb-6">
        We use cookies and similar tracking technologies to track activity on
        our Site and store certain information. You can instruct your browser to
        refuse all cookies or to indicate when a cookie is being sent.
      </p>

      <h2 className="mt-8 mb-4 font-semibold text-2xl">
        3. How We Collect Your Information
      </h2>
      <ul className="mb-6 list-disc pl-6">
        <li className="mb-2">
          <strong>Directly from You:</strong> When you contact us, book a
          consultation, submit inquiries through our Site, or otherwise interact
          with our services.
        </li>
        <li className="mb-2">
          <strong>Automatically:</strong> Through your use of the Site,
          including through cookies and other tracking technologies.
        </li>
        <li className="mb-2">
          <strong>From Third Parties:</strong> We may receive information about
          you from third-party services such as our booking platform (Calendly)
          when you schedule appointments.
        </li>
      </ul>

      <h2 className="mt-8 mb-4 font-semibold text-2xl">
        4. Purpose and Legal Basis for Processing
      </h2>
      <h3 className="mt-6 mb-3 font-semibold text-xl">4.1 Purpose</h3>
      <p className="mb-4">
        We use your Personal Data for the following purposes:
      </p>
      <ul className="mb-6 list-disc pl-6">
        <li className="mb-2">
          <strong>To Provide Our Services:</strong> Including scheduling and
          managing consultations and responding to inquiries.
        </li>
        <li className="mb-2">
          <strong>To Improve Our Site and Services:</strong> Analyzing usage
          data to enhance functionality and user experience.
        </li>
        <li className="mb-2">
          <strong>To Communicate with You:</strong> Sending relevant
          information, newsletters, and marketing communications (with your
          consent where required).
        </li>
        <li className="mb-2">
          <strong>To Ensure Security:</strong> Protecting against fraudulent
          activities and ensuring the security of our Site.
        </li>
        <li className="mb-2">
          <strong>To Comply with Legal Obligations:</strong> Adhering to
          applicable laws and regulations.
        </li>
      </ul>

      <h3 className="mt-6 mb-3 font-semibold text-xl">4.2 Legal Basis</h3>
      <p className="mb-6">
        We process your Personal Data based on the following legal grounds:
      </p>
      <ul className="mb-6 list-disc pl-6">
        <li className="mb-2">
          <strong>Contractual Necessity:</strong> Processing is necessary for
          the performance of a contract with you or to take steps at your
          request before entering into a contract.
        </li>
        <li className="mb-2">
          <strong>Legitimate Interests:</strong> Processing is necessary for our
          legitimate interests, provided your interests do not override them.
        </li>
        <li className="mb-2">
          <strong>Consent:</strong> Where required, we obtain your explicit
          consent to process your Personal Data.
        </li>
        <li className="mb-2">
          <strong>Legal Obligation:</strong> Processing is necessary to comply
          with legal obligations.
        </li>
      </ul>

      <h2 className="mt-8 mb-4 font-semibold text-2xl">5. Data Retention</h2>
      <p className="mb-6">
        We retain your Personal Data only for as long as necessary to fulfill
        the purposes for which it was collected, including for the purposes of
        satisfying any legal, accounting, or reporting requirements. Specific
        retention periods depend on the type of data and the purpose of
        processing.
      </p>

      <h2 className="mt-8 mb-4 font-semibold text-2xl">
        6. Data Sharing and Disclosure
      </h2>
      <h3 className="mt-6 mb-3 font-semibold text-xl">
        6.1 Third-Party Service Providers
      </h3>
      <p className="mb-4">
        We may share your Personal Data with third-party service providers who
        perform services on our behalf, such as booking platforms, data
        analysis, email delivery, hosting services, and customer support. These
        service providers are contractually obligated to protect your Personal
        Data and may only use it for the purposes specified by us.
      </p>

      <h3 className="mt-6 mb-3 font-semibold text-xl">
        6.2 Legal Requirements
      </h3>
      <p className="mb-4">
        We may disclose your Personal Data if required to do so by law or in
        response to valid requests by public authorities (e.g., a court or
        government agency).
      </p>

      <h3 className="mt-6 mb-3 font-semibold text-xl">
        6.3 Business Transfers
      </h3>
      <p className="mb-4">
        In the event of a merger, acquisition, or sale of all or a portion of
        our assets, your Personal Data may be transferred as part of that
        transaction, provided that appropriate safeguards are in place to
        protect your information.
      </p>

      <h3 className="mt-6 mb-3 font-semibold text-xl">
        6.4 Aggregated or Anonymized Data
      </h3>
      <p className="mb-6">
        We may share aggregated or anonymized data that does not directly
        identify you with third parties for various purposes, including research
        and analytics.
      </p>

      <h2 className="mt-8 mb-4 font-semibold text-2xl">
        7. International Data Transfers
      </h2>
      <p className="mb-6">
        Your Personal Data may be transferred to and processed in countries
        outside the United Kingdom. These countries may have data protection
        laws that differ from those in your country. When we transfer your
        Personal Data internationally, we ensure that appropriate safeguards are
        in place, such as standard contractual clauses approved by the
        Information Commissioner's Office (ICO).
      </p>

      <h2 className="mt-8 mb-4 font-semibold text-2xl">8. Your Rights</h2>
      <p className="mb-6">
        Under the UK General Data Protection Regulation (UK GDPR) and the Data
        Protection Act 2018, you have the following rights:
      </p>
      <h3 className="mt-6 mb-3 font-semibold text-xl">8.1 Access</h3>
      <p className="mb-4">
        You have the right to request access to your Personal Data and obtain
        information about how we process it.
      </p>

      <h3 className="mt-6 mb-3 font-semibold text-xl">8.2 Rectification</h3>
      <p className="mb-4">
        You can request correction of any inaccurate or incomplete Personal Data
        we hold about you.
      </p>

      <h3 className="mt-6 mb-3 font-semibold text-xl">
        8.3 Erasure (&quot;Right to be Forgotten&quot;)
      </h3>
      <p className="mb-4">
        You may request the deletion of your Personal Data under certain
        circumstances, such as when it is no longer necessary for the purposes
        for which it was collected.
      </p>

      <h3 className="mt-6 mb-3 font-semibold text-xl">
        8.4 Restriction of Processing
      </h3>
      <p className="mb-4">
        You have the right to request the restriction of processing your
        Personal Data in specific situations, such as when you contest its
        accuracy.
      </p>

      <h3 className="mt-6 mb-3 font-semibold text-xl">8.5 Data Portability</h3>
      <p className="mb-4">
        You can request a copy of your Personal Data in a structured, commonly
        used, and machine-readable format and have the right to transmit it to
        another controller.
      </p>

      <h3 className="mt-6 mb-3 font-semibold text-xl">8.6 Objection</h3>
      <p className="mb-4">
        You have the right to object to the processing of your Personal Data
        based on legitimate interests or for direct marketing purposes.
      </p>

      <h3 className="mt-6 mb-3 font-semibold text-xl">
        8.7 Automated Decision-Making and Profiling
      </h3>
      <p className="mb-4">
        You have the right not to be subject to automated decision-making,
        including profiling, that produces legal or similarly significant
        effects on you.
      </p>

      <h3 className="mt-6 mb-3 font-semibold text-xl">
        8.8 Withdrawal of Consent
      </h3>
      <p className="mb-4">
        Where processing is based on your consent, you have the right to
        withdraw your consent at any time without affecting the lawfulness of
        processing based on consent before its withdrawal.
      </p>

      <h3 className="mt-6 mb-3 font-semibold text-xl">
        8.9 How to Exercise Your Rights
      </h3>
      <p className="mb-6">
        To exercise any of your rights, please contact us using the contact
        details provided in Section 17. We will respond to your request within
        one month.
      </p>

      <h2 className="mt-8 mb-4 font-semibold text-2xl">
        9. Children's Privacy
      </h2>
      <p className="mb-6">
        Our Site and Services are not intended for individuals under the age of
        18. We do not knowingly collect Personal Data from children. If we
        become aware that we have inadvertently received Personal Data from a
        child, we will take steps to delete such information promptly.
      </p>

      <h2 className="mt-8 mb-4 font-semibold text-2xl">
        10. Security of Your Data
      </h2>
      <p className="mb-6">
        We implement appropriate technical and organizational measures to
        protect your Personal Data against unauthorized access, loss, misuse, or
        alteration. These measures include encryption, access controls, and
        regular security assessments. However, no method of transmission over
        the internet or electronic storage is 100% secure, and we cannot
        guarantee absolute security.
      </p>

      <h2 className="mt-8 mb-4 font-semibold text-2xl">
        11. Cookies and Tracking Technologies
      </h2>
      <h3 className="mt-6 mb-3 font-semibold text-xl">11.1 What Are Cookies</h3>
      <p className="mb-4">
        Cookies are small text files stored on your device that help us enhance
        your experience on our Site.
      </p>

      <h3 className="mt-6 mb-3 font-semibold text-xl">
        11.2 How We Use Cookies
      </h3>
      <p className="mb-4">We use cookies to:</p>
      <ul className="mb-6 list-disc pl-6">
        <li className="mb-2">
          <strong>Improve Performance:</strong> Analyze how our Site is used to
          improve functionality and performance.
        </li>
        <li className="mb-2">
          <strong>Personalize Content:</strong> Customize content and
          advertisements based on your preferences.
        </li>
        <li className="mb-2">
          <strong>Marketing:</strong> Track the effectiveness of our marketing
          campaigns.
        </li>
      </ul>

      <h3 className="mt-6 mb-3 font-semibold text-xl">11.3 Managing Cookies</h3>
      <p className="mb-6">
        You can control the use of cookies through your browser settings. Please
        note that disabling cookies may affect the functionality of our Site.
      </p>

      <h2 className="mt-8 mb-4 font-semibold text-2xl">
        12. Third-Party Links
      </h2>
      <p className="mb-6">
        Our Site may contain links to third-party websites and services that are
        not operated by us. We are not responsible for the privacy practices or
        content of these third parties. We encourage you to review the privacy
        policies of any third-party sites you visit.
      </p>

      <h2 className="mt-8 mb-4 font-semibold text-2xl">
        13. Changes to This Privacy Policy
      </h2>
      <p className="mb-6">
        We may update this Privacy Policy from time to time. We will notify you
        of any changes by posting the new Privacy Policy on our Site. You are
        advised to review this Privacy Policy periodically for any updates.
        Changes are effective when they are posted on this page.
      </p>

      <h2 className="mt-8 mb-4 font-semibold text-2xl">
        14. Data Breach Notification
      </h2>
      <p className="mb-6">
        In the event of a data breach that affects your Personal Data, we will
        notify you and the relevant supervisory authority in accordance with
        applicable laws and regulations. We will provide information about the
        nature of the breach, the data affected, and the measures we are taking
        to address it.
      </p>

      <h2 className="mt-8 mb-4 font-semibold text-2xl">
        15. Third-Party Services
      </h2>
      <p className="mb-6">
        We may use third-party services that process Personal Data on our
        behalf, such as hosting providers, email service providers, and booking
        systems. These third parties are contractually obligated to protect your
        Personal Data and are not permitted to use it for any other purpose.
      </p>

      <h2 className="mt-8 mb-4 font-semibold text-2xl">
        16. Your California Privacy Rights
      </h2>
      <p className="mb-6">
        If you are a resident of California, you may have additional rights
        under the California Consumer Privacy Act (CCPA). For more information,
        please contact us using the details provided in Section 17.
      </p>

      <h2 className="mt-8 mb-4 font-semibold text-2xl">17. Contact Us</h2>
      <p className="mb-4">
        If you have any questions about this Privacy Policy, please contact us:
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
