import PageContainer from '@/components/layout/PageContainer';

const PrivacyPolicyPage = () => {
  return (
    <PageContainer className="px-4 py-12 sm:px-6 lg:px-8">
      <article className="relative mx-auto max-w-3xl">
        <h1 className="text-primary mb-6 text-4xl font-extrabold tracking-tight sm:text-5xl">
          Privacy Policy
        </h1>

        <section className="mb-8">
          <h2 className="text-primary mb-4 text-2xl font-bold">
            1. Introduction
          </h2>
          <p className="mb-4 leading-relaxed text-gray-700">
            Welcome to Couples Corner (&apos;we&apos;, &apos;our&apos;, or
            &apos;us&apos;). We are committed to protecting your privacy and
            handling your data in an open and transparent manner. This Privacy
            Policy explains how we collect, use, disclose, and safeguard your
            information when you visit our website https://www.couples-corner.com
            (the &apos;Service&apos;). Please read this Privacy Policy carefully.
            If you do not agree with the terms of this Privacy Policy, please do
            not access the Service.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-primary mb-4 text-2xl font-bold">
            2. Information We Collect
          </h2>
          <p className="mb-4 leading-relaxed text-gray-700">
            We collect various types of information to provide and improve our
            Service to you:
          </p>
          <h3 className="text-primary mb-2 text-xl font-semibold">
            Personal Data
          </h3>
          <p className="mb-4 leading-relaxed text-gray-700">
            When you create an account and use our Service, we may collect
            personally identifiable information, such as:
          </p>
          <ul className="mb-4 list-disc pl-5 leading-relaxed text-gray-700">
            <li className="mb-2">
              <strong>Authentication Data:</strong> We use Clerk for
              authentication, which handles your user ID and manages your
              session. While we do not store your passwords directly, Clerk
              provides us with a unique identifier for your account.
            </li>
            <li className="mb-2">
              <strong>Couple Information:</strong> During the onboarding
              process, we collect your first name, your partner&apos;s first
              name, and your relationship start date. We then generate a couple
              name (e.g., &apos;[Your Name] & [Partner&apos;s Name]&apos;) which
              is stored.
            </li>
            <li className="mb-2">
              <strong>Usage Data:</strong> We track your progress within the
              app, including the total moments you have completed and which
              moments you have access to. This helps us personalize your
              experience and track your engagement.
            </li>
          </ul>

          <h3 className="text-primary mb-2 text-xl font-semibold">
            Payment Information
          </h3>
          <p className="mb-4 leading-relaxed text-gray-700">
            We use Stripe for all payment processing. We do not directly collect
            or store your credit card details or other sensitive payment
            information on our servers. All payment transactions are securely
            processed by Stripe, and their privacy policy governs the collection
            and use of your payment data.
          </p>

          <h3 className="text-primary mb-2 text-xl font-semibold">
            Non-Personal Data
          </h3>
          <p className="mb-4 leading-relaxed text-gray-700">
            We may also collect non-personal information such as browser type,
            operating system, and IP addresses to help us understand how users
            interact with our Service and to improve its functionality.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-primary mb-4 text-2xl font-bold">
            3. How We Use Your Information
          </h2>
          <p className="mb-4 leading-relaxed text-gray-700">
            We use the information we collect for various purposes, including:
          </p>
          <ul className="list-disc pl-5 leading-relaxed text-gray-700">
            <li className="mb-2">
              To provide, operate, and maintain our Service.
            </li>
            <li className="mb-2">
              To improve, personalize, and expand our Service.
            </li>
            <li className="mb-2">
              To understand and analyze how you use our Service.
            </li>
            <li className="mb-2">
              To develop new products, services, features, and functionality.
            </li>
            <li className="mb-2">
              To communicate with you, either directly or through one of our
              partners, including for customer service, to provide you with
              updates and other information relating to the Service, and for
              marketing and promotional purposes.
            </li>
            <li className="mb-2">
              To process your transactions and manage your subscriptions.
            </li>
            <li className="mb-2">To find and prevent fraud.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-primary mb-4 text-2xl font-bold">
            4. How We Share Your Information
          </h2>
          <p className="mb-4 leading-relaxed text-gray-700">
            We may share your information in the following situations:
          </p>
          <ul className="list-disc pl-5 leading-relaxed text-gray-700">
            <li className="mb-2">
              <strong>With Your Partner:</strong> As the Service is designed for
              couples, certain information (such as your couple name,
              relationship start date, and completed moments) is accessible by
              both you and your linked partner.
            </li>
            <li className="mb-2">
              <strong>Service Providers:</strong> We may share your information
              with third-party vendors, service providers, contractors, or
              agents who perform services for us or on our behalf, including
              payment processing (Stripe) and authentication (Clerk).
            </li>
            <li className="mb-2">
              <strong>Business Transfers:</strong> We may share or transfer your
              information in connection with, or during negotiations of, any
              merger, sale of company assets, financing, or acquisition of all
              or a portion of our business to another company.
            </li>
            <li className="mb-2">
              <strong>Legal Obligations:</strong> We may disclose your
              information where we are legally required to do so in order to
              comply with applicable law, governmental requests, a judicial
              proceeding, court order, or legal process.
            </li>
            <li className="mb-2">
              <strong>To Protect Our Rights:</strong> We may disclose your
              information where we believe it is necessary to investigate,
              prevent, or take action regarding potential violations of our
              policies, suspected fraud, situations involving potential threats
              to the safety of any person, and illegal activities, or as
              evidence in litigation in which we are involved.
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-primary mb-4 text-2xl font-bold">
            5. Data Security
          </h2>
          <p className="mb-4 leading-relaxed text-gray-700">
            We use administrative, technical, and physical security measures to
            help protect your personal information. While we have taken
            reasonable steps to secure the personal information you provide to
            us, please be aware that despite our efforts, no security measures
            are perfect or impenetrable, and no method of data transmission can
            be guaranteed against any interception or other type of misuse.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-primary mb-4 text-2xl font-bold">
            6. Your Data Protection Rights
          </h2>
          <p className="mb-4 leading-relaxed text-gray-700">
            Depending on your location, you may have the following rights
            regarding your personal data:
          </p>
          <ul className="list-disc pl-5 leading-relaxed text-gray-700">
            <li className="mb-2">
              <strong>Right to Access:</strong> You have the right to request
              copies of your personal data.
            </li>
            <li className="mb-2">
              <strong>Right to Rectification:</strong> You have the right to
              request that we correct any information you believe is inaccurate
              or complete information you believe is incomplete.
            </li>
            <li className="mb-2">
              <strong>Right to Erasure:</strong> You have the right to request
              that we erase your personal data, under certain conditions.
            </li>
            <li className="mb-2">
              <strong>Right to Restrict Processing:</strong> You have the right
              to request that we restrict the processing of your personal data,
              under certain conditions.
            </li>
            <li className="mb-2">
              <strong>Right to Object to Processing:</strong> You have the right
              to object to our processing of your personal data, under certain
              conditions.
            </li>
            <li className="mb-2">
              <strong>Right to Data Portability:</strong> You have the right to
              request that we transfer the data that we have collected to
              another organization, or directly to you, under certain
              conditions.
            </li>
          </ul>
          <p className="mt-4 leading-relaxed text-gray-700">
            To exercise any of these rights, please contact us at the email
            address provided below.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-primary mb-4 text-2xl font-bold">
            7. Children&apos;s Privacy
          </h2>
          <p className="mb-4 leading-relaxed text-gray-700">
            Our Service is not intended for individuals under the age of 18. We
            do not knowingly collect personally identifiable information from
            anyone under the age of 18. If you are a parent or guardian and you
            are aware that your child has provided us with Personal Data, please
            contact us. If we become aware that we have collected Personal Data
            from children without verification of parental consent, we take
            steps to remove that information from our servers.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-primary mb-4 text-2xl font-bold">
            8. Changes to This Privacy Policy
          </h2>
          <p className="mb-4 leading-relaxed text-gray-700">
            We may update our Privacy Policy from time to time. We will notify
            you of any changes by posting the new Privacy Policy on this page.
            You are advised to review this Privacy Policy periodically for any
            changes. Changes to this Privacy Policy are effective when they are
            posted on this page.
          </p>
        </section>

        <section>
          <h2 className="text-primary mb-4 text-2xl font-bold">
            9. Contact Us
          </h2>
          <p className="mb-4 leading-relaxed text-gray-700">
            If you have any questions about this Privacy Policy, please contact
            us by email at:
            <a
              className="text-primary ml-1 hover:underline"
              href="mailto:rickysdefazio@gmail.com"
            >
              rickysdefazio@gmail.com
            </a>
            .
          </p>
        </section>
      </article>
    </PageContainer>
  );
};

export default PrivacyPolicyPage;
