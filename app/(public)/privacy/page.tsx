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
            This policy explains how Couples Corner handles your information
            when you visit{' '}
            <a
              className="text-primary underline"
              href="https://couples-corner.com"
            >
              couples-corner.com
            </a>{' '}
            (the &apos;Service&apos;), create an account, or capture a moment.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-primary mb-4 text-2xl font-bold">
            2. Information We Collect
          </h2>
          <ul className="list-disc pl-5 leading-relaxed text-gray-700">
            <li className="mb-2">
              <strong>Account and session.</strong> Clerk handles the sign-in
              details you provide and uses cookies to manage your session. We
              use your Clerk user ID to identify your account and record in
              Clerk whether you have finished setting up your profile.
            </li>
            <li className="mb-2">
              <strong>Couple profile.</strong> We combine your first name and
              your partner&apos;s first name into a display name. We store it
              with your relationship start date and Clerk user ID.
            </li>
            <li className="mb-2">
              <strong>Activity history.</strong> When you capture a moment, we
              record which activity you completed, how many times you have
              completed it, and your total number of captures. We also store
              when we first created your profile and each activity record.
            </li>
            <li className="mb-2">
              <strong>Site usage and performance.</strong> Vercel hosts the site
              and processes requests from your browser, including your IP
              address. Vercel Web Analytics measures page views and traffic
              sources. Vercel Speed Insights measures how quickly pages load and
              respond to interactions. These tools can collect the page URL,
              browser, and device information.
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-primary mb-4 text-2xl font-bold">
            3. How We Use Your Information
          </h2>
          <p className="mb-4 leading-relaxed text-gray-700">
            We use your account information to sign you in and load your
            profile. Your dashboard uses your relationship start date to show
            how long you have been together and when your next anniversary
            falls. Your activity history lets you keep track of completed
            moments.
          </p>
          <p className="mb-4 leading-relaxed text-gray-700">
            We use site usage and performance information to understand which
            pages people visit and where the site is slow. If you contact us, we
            use the information you provide to respond to your request.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-primary mb-4 text-2xl font-bold">
            4. How We Share Your Information
          </h2>
          <p className="mb-4 leading-relaxed text-gray-700">
            Your couple profile belongs to the account that created it. Entering
            your partner&apos;s name does not give another account access to
            your profile or history.
          </p>
          <ul className="list-disc pl-5 leading-relaxed text-gray-700">
            <li className="mb-2">
              <strong>Service providers.</strong> We use Clerk for sign-in and
              session management, Supabase to store your couple profile and
              activity history, and Vercel for hosting, analytics, and
              performance monitoring.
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
            We check your sign-in status before loading your dashboard and use
            your Clerk session to authenticate requests to Supabase. No online
            service can guarantee complete security. If you suspect someone has
            accessed your account, please contact us using the email below.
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
            For privacy questions or requests about your data, email{' '}
            <a
              className="text-primary wrap-anywhere underline"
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
