import React from 'react';
import { useAllContext } from '../context/AppContext';
import { ArrowLeft } from 'lucide-react';

export const PrivacyPolicyView: React.FC = () => {
  const { navigateTo } = useAllContext();

  return (
    <div className="w-full flex flex-col p-2 text-white pb-10">
      {/* Back button and title */}
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={() => navigateTo('/start')}
          className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 transition-all cursor-pointer"
          aria-label="Go back"
        >
          <ArrowLeft size={20} className="text-white" />
        </button>
        <h1 className="text-2xl md:text-3xl font-bold text-[#ffb540]">Privacy Policy</h1>
      </div>

      <div className="space-y-6 text-gray-300 text-sm bg-black/40 p-5 md:p-6 rounded-2xl border border-white/10 backdrop-blur-sm shadow-xl leading-relaxed">
        <p className="text-xs italic text-gray-400">Last Updated: May 13, 2026</p>

        <section>
          <h2 className="text-lg font-semibold text-white mb-2 border-b border-white/10 pb-1.5">
            1. Introduction
          </h2>
          <p>
            Robox Quiz (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) respects your privacy and is committed to protecting your personal data. This privacy policy informs you how we look after your personal data when you use our web application and tells you about your privacy rights and how the law protects you.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white mb-2 border-b border-white/10 pb-1.5">
            2. Data We Collect
          </h2>
          <div className="space-y-3">
            <div>
              <h3 className="font-medium text-[#ffb540]">A. Usage Information</h3>
              <p>
                We collect information about your interaction with the app, including screen views, quiz attempts, and ad impressions. This is done via Google Analytics and our internal analytics API to improve user experience.
              </p>
            </div>
            <div>
              <h3 className="font-medium text-[#ffb540]">B. Technical Data</h3>
              <p>
                When you access our App, we may automatically collect technical data such as your IP address, browser type, device information, and session identifiers.
              </p>
            </div>
            <div>
              <h3 className="font-medium text-[#ffb540]">C. Local Storage Data</h3>
              <p>
                We use your browser&apos;s local storage to save your game progress, including your coin balance and quiz settings. This data remains on your device and is not stored on our servers unless specifically stated.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white mb-2 border-b border-white/10 pb-1.5">
            3. Virtual Currency (Coins)
          </h2>
          <p>
            The &quot;Coins&quot; used in Robox Quiz are a form of virtual currency. They have <strong>no real-world monetary value</strong>, cannot be redeemed for real money, and are non-transferable. We collect data related to your coin balance primarily through local storage on your device to facilitate gameplay.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white mb-2 border-b border-white/10 pb-1.5">
            4. Advertising
          </h2>
          <p>
            We use Google AdSense (Google Ad Placement API) to serve advertisements. These third-party ad servers or ad networks use technology to send, directly to your browser, the advertisements and links that appear on Robox Quiz. They automatically receive your IP address when this occurs.
          </p>
          <ul className="list-disc ml-5 mt-2 space-y-1 text-gray-300">
            <li>We use &quot;Ad Breaks&quot; and &quot;Rewarded Ads&quot; to monetize our content.</li>
            <li>Personalized advertising may be served based on your interests, as determined by Google.</li>
            <li>You can manage your ad preferences through Google&apos;s Ad Settings.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white mb-2 border-b border-white/10 pb-1.5">
            5. Cookies and Tracking
          </h2>
          <p>We use cookies to enhance your experience:</p>
          <ul className="list-disc ml-5 mt-2 space-y-1 text-gray-300">
            <li><span className="text-white font-medium">session_id</span>: To maintain your session across different pages.</li>
            <li><span className="text-white font-medium">gclId</span>: To track the effectiveness of our marketing campaigns via Google.</li>
            <li>Third-party cookies from Google for analytics and advertising purposes.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white mb-2 border-b border-white/10 pb-1.5">
            6. Children&apos;s Privacy
          </h2>
          <p>
            Robox Quiz is designed for a general audience. We do not knowingly collect personally identifiable information from children under 13. If you are a parent or guardian and you are aware that your child has provided us with personal data, please contact us so that we can take necessary actions.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white mb-2 border-b border-white/10 pb-1.5">
            7. Data Sharing
          </h2>
          <p>We share your data with third-party service providers who perform services for us or on our behalf, such as:</p>
          <ul className="list-disc ml-5 mt-2 space-y-1 text-gray-300">
            <li>Google (AdSense and Analytics)</li>
            <li>Cloud hosting and analytics providers</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white mb-2 border-b border-white/10 pb-1.5">
            8. Your Rights
          </h2>
          <p>
            Depending on your location, you may have rights under data protection laws (like GDPR or CCPA), including the right to access, correct, or delete your personal data. To exercise these rights, please contact us.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white mb-2 border-b border-white/10 pb-1.5">
            9. Contact Information
          </h2>
          <p>If you have any questions about this Privacy Policy, you can contact us at:</p>
          <p className="mt-2 text-[#ffb540] font-semibold">Email: support@Roboxquiz.com</p>
        </section>
      </div>

      <div className="mt-8 text-center text-gray-500 text-xs">
        <p>© 2026 Robox Quiz. All rights reserved.</p>
      </div>
    </div>
  );
};
