export const metadata = { alternates: { canonical: '/en/legal/privacy', languages: { de: '/de/rechtliches/datenschutz', en: '/en/legal/privacy' } }, title: { absolute: 'Privacy – Saimôr' } };

export default function Page() {
  return (
    <div className="section">
      <div className="max-w-3xl mx-auto px-6">
        <h1 className="text-[28px] md:text-[34px] font-medium mb-8">Privacy Policy</h1>

        {/* Poetic Introduction */}
        <div className="mb-12 p-6 bg-gradient-to-r from-yellow-50 to-yellow-100 rounded-2xl border border-yellow-200">
          <blockquote className="font-serif text-xl italic text-slate-700 leading-relaxed" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
            &ldquo;Clarity requires trust. Trust requires transparency.
            Transparency about what we collect, why we do it, and how we protect it.&rdquo;
          </blockquote>
        </div>

        <div className="prose prose-lg max-w-none">
          <h2 className="text-2xl font-semibold mb-4 text-slate-800">Data Controller</h2>
          <p className="mb-6 text-slate-700">
            Saimôr<br />
            [Address will be added upon business registration]<br />
            E-Mail: contact@saimor.world
          </p>

          <h2 className="text-2xl font-semibold mb-4 text-slate-800">Hosting & Infrastructure</h2>
          <p className="mb-6 text-slate-700">
            This website is hosted by <strong>Vercel Inc.</strong> (USA).
            Vercel processes technical data such as IP addresses and access times to provide the website.
            For more information, see <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-yellow-600 hover:underline">Vercel&apos;s Privacy Policy</a>.
          </p>

          <h2 className="text-2xl font-semibold mb-4 text-slate-800">Analytics & Statistics</h2>
          <p className="mb-6 text-slate-700">
            We use <strong>Matomo</strong> (self-hosted, anonymized) for website analytics.
            No personal profiles are created, only aggregated statistics are collected to improve our website.
            IP addresses are anonymized and cookies are not used for tracking.
          </p>

          <h2 className="text-2xl font-semibold mb-4 text-slate-800">Contact Form & Bookings</h2>
          <p className="mb-6 text-slate-700">
            When using our contact form or making bookings via Cal.com, the data you enter
            (name, email address, message) is used exclusively to process your inquiry and is not shared with third parties.
          </p>

          <h2 className="text-2xl font-semibold mb-4 text-slate-800">Security Check & Trial Workspace</h2>
          <p className="mb-4 text-slate-700">
            When you use our security check, we process the domain you enter as well as publicly available
            technical signals for that domain (e.g. DNS and email authentication, TLS certificate, security
            headers). This is a passive analysis of publicly accessible information, without any intrusion
            into your systems. If you provide an email address, we use it to send you access to your result.
          </p>
          <p className="mb-6 text-slate-700">
            The result creates a <strong>time-limited trial workspace</strong> in our EU system (Hetzner,
            Germany) where the findings are stored. This workspace is limited to <strong>20 days</strong>.
            If you do not convert it into a permanent account within that time, it becomes invalid and the
            associated trial data is deleted. You can request access to, or immediate deletion of, your data
            at any time at contact@saimor.world.
          </p>

          <h2 id="domain-markt" className="scroll-mt-28 text-2xl font-semibold mb-4 text-slate-800">Offers for .xyz domains</h2>
          <p className="mb-6 text-slate-700">
            If you make an offer for one of our .xyz domains at saimor.world/markt, we store your email address, the amount,
            the status of the sale and your optional note in order to answer your offer and carry out the sale (Art. 6(1)(b)
            GDPR). To prevent mass requests we store a value of your IP address hashed with a secret for one day, never the
            plain IP (Art. 6(1)(f) GDPR). The data is kept in our database (Neon Postgres). If no sale takes place, we delete
            the offer after 90 days. After a sale we keep it for as long as tax and commercial law requires. Payment is made
            through the escrow provider Escrow.com, to which we pass your email address and the details of the sale. Its{' '}
            <a href="https://www.escrow.com/escrow-101/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-yellow-600 hover:underline">privacy policy</a> applies.
          </p>

          <h2 className="text-2xl font-semibold mb-4 text-slate-800">External Services</h2>
          <ul className="mb-6 text-slate-700 list-disc pl-6">
            <li><strong>Cal.com:</strong> For appointment bookings. <a href="https://cal.com/privacy" target="_blank" rel="noopener noreferrer" className="text-yellow-600 hover:underline">Cal.com Privacy Policy</a></li>
            <li><strong>Fonts:</strong> All fonts are hosted locally, no connection to Google Fonts or other external services is made.</li>
          </ul>

          <h2 className="text-2xl font-semibold mb-4 text-slate-800">Your Rights (GDPR)</h2>
          <p className="mb-4 text-slate-700">You have the right to:</p>
          <ul className="mb-6 text-slate-700 list-disc pl-6">
            <li>Information about the processing of your personal data</li>
            <li>Correction of incorrect data</li>
            <li>Deletion of your data</li>
            <li>Restriction of processing</li>
            <li>Data portability</li>
            <li>Object to processing</li>
          </ul>

          <h2 className="text-2xl font-semibold mb-4 text-slate-800">Contact</h2>
          <p className="mb-6 text-slate-700">
            If you have questions about privacy or want to exercise your rights, please contact:
            <strong> contact@saimor.world</strong>
          </p>

          <div className="mt-8 p-4 bg-slate-100 rounded-xl">
            <p className="text-sm text-slate-600">
              Status: July 2026 | This privacy policy is regularly reviewed and updated as needed.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
