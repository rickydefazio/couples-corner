import PageContainer from '@/components/layout/PageContainer';
import Link from 'next/link';

const TermsOfServicePage = () => {
  return (
    <PageContainer className="px-4 py-12 sm:px-6 lg:px-8">
      <article className="relative mx-auto max-w-3xl">
        <h1 className="text-primary mb-6 text-4xl font-extrabold tracking-tight sm:text-5xl">
          Terms of Service
        </h1>

        <section className="mb-8">
          <h2 className="text-primary mb-4 text-2xl font-bold">
            1. Acceptance of Terms
          </h2>
          <p className="mb-4 leading-relaxed text-gray-700">
            By accessing and using Couples Corner (&apos;the Service&apos;), you
            agree to be bound by these Terms of Service (&apos;Terms&apos;), our
            Privacy Policy, and all applicable laws and regulations. If you do
            not agree with any of these Terms, you are prohibited from using or
            accessing this site.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-primary mb-4 text-2xl font-bold">
            2. Description of Service
          </h2>
          <p className="mb-4 leading-relaxed text-gray-700">
            Couples Corner is free to use. You can browse date ideas, follow
            step-by-step instructions, and track the moments you complete
            together. Some activities, such as going out to dinner, may involve
            expenses you pay directly to others.
          </p>
          <p className="mb-4 leading-relaxed text-gray-700">
            We are continuously improving our Service, and new features may be
            added, or existing features modified or removed at our discretion,
            without prior notice.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-primary mb-4 text-2xl font-bold">
            3. User Accounts and Onboarding
          </h2>
          <ul className="list-disc pl-5 leading-relaxed text-gray-700">
            <li className="mb-2">
              <strong>Account Creation:</strong> To access certain features of
              the Service, you must create an account and complete our
              onboarding process. You agree to provide accurate, current, and
              complete information during the registration and onboarding
              process and to update such information to keep it accurate,
              current, and complete.
            </li>
            <li className="mb-2">
              <strong>Couple Profile:</strong> Your couple profile and progress
              are tied to the account you use to sign in. Adding your
              partner&apos;s first name does not create or link a separate
              account for them.
            </li>
            <li className="mb-2">
              <strong>Account Security:</strong> You are responsible for
              safeguarding your password and for any activities or actions under
              your account. Couples Corner cannot and will not be liable for any
              loss or damage arising from your failure to comply with the above
              requirements.
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-primary mb-4 text-2xl font-bold">
            4. Data Privacy
          </h2>
          <p className="mb-4 leading-relaxed text-gray-700">
            Our{' '}
            <Link href="/privacy" className="text-primary underline">
              Privacy Policy
            </Link>{' '}
            explains how we collect, use, and share information, including both
            first names, your relationship start date, and your completed
            moments. By using the Service, you consent to the collection and use
            of your data as described in that policy.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-primary mb-4 text-2xl font-bold">
            5. Intellectual Property
          </h2>
          <p className="mb-4 leading-relaxed text-gray-700">
            All content provided on Couples Corner, including but not limited to
            text, graphics, logos, images, as well as the compilation thereof,
            and any software used on the Site, is the property of Couples Corner
            or its suppliers and protected by copyright and other laws that
            protect intellectual property and proprietary rights.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-primary mb-4 text-2xl font-bold">
            6. Prohibited Conduct
          </h2>
          <p className="mb-4 leading-relaxed text-gray-700">
            You agree not to engage in any of the following prohibited
            activities:
          </p>
          <ul className="list-disc pl-5 leading-relaxed text-gray-700">
            <li className="mb-2">
              Using the Service for any illegal purpose or in violation of any
              local, state, national, or international law.
            </li>
            <li className="mb-2">
              Harassing, abusing, or harming another person or entity.
            </li>
            <li className="mb-2">
              Interfering with or disrupting the Service or servers or networks
              connected to the Service.
            </li>
            <li className="mb-2">
              Impersonating any person or entity or falsely stating or otherwise
              misrepresenting your affiliation with a person or entity.
            </li>
            <li className="mb-2">
              Attempting to decipher, decompile, disassemble, or reverse
              engineer any of the software comprising or in any way making up a
              part of the Service.
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-primary mb-4 text-2xl font-bold">
            7. Disclaimers
          </h2>
          <p className="mb-4 leading-relaxed text-gray-700">
            THE SERVICE IS PROVIDED &quot;AS IS,&quot; WITHOUT WARRANTY OF ANY
            KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE
            WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND
            NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS
            BE LIABLE FOR ANY CLAIM, DAMAGES, OR OTHER LIABILITY, WHETHER IN AN
            ACTION OF CONTRACT, TORT, OR OTHERWISE, ARISING FROM, OUT OF, OR IN
            CONNECTION WITH THE SERVICE OR THE USE OR OTHER DEALINGS IN THE
            SERVICE. Couples Corner is not a substitute for professional
            relationship counseling, therapy, or medical advice.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-primary mb-4 text-2xl font-bold">
            8. Limitation of Liability
          </h2>
          <p className="mb-4 leading-relaxed text-gray-700">
            TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, IN NO EVENT SHALL
            COUPLES CORNER OR ITS AFFILIATES, AGENTS, DIRECTORS, EMPLOYEES,
            SUPPLIERS OR LICENSORS BE LIABLE FOR ANY INDIRECT, PUNITIVE,
            INCIDENTAL, SPECIAL, CONSEQUENTIAL OR EXEMPLARY DAMAGES, INCLUDING
            WITHOUT LIMITATION DAMAGES FOR LOSS OF PROFITS, GOODWILL, USE, DATA
            OR OTHER INTANGIBLE LOSSES, THAT RESULT FROM THE USE OF, OR
            INABILITY TO USE, THIS SERVICE.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-primary mb-4 text-2xl font-bold">
            9. Governing Law
          </h2>
          <p className="mb-4 leading-relaxed text-gray-700">
            These Terms shall be governed and construed in accordance with the
            laws of the Commonwealth of Virginia, United States, without regard
            to its conflict of law provisions.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-primary mb-4 text-2xl font-bold">
            10. Changes to Terms
          </h2>
          <p className="mb-4 leading-relaxed text-gray-700">
            We reserve the right, at our sole discretion, to modify or replace
            these Terms at any time. If a revision is material, we will provide
            at least 30 days&apos; notice prior to any new terms taking effect.
            What constitutes a material change will be determined at our sole
            discretion.
          </p>
        </section>

        <section>
          <h2 className="text-primary mb-4 text-2xl font-bold">
            11. Contact Us
          </h2>
          <p className="mb-4 leading-relaxed text-gray-700">
            For questions about these Terms, email{' '}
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

export default TermsOfServicePage;
