import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/nuvoryn/Nav";
import { Footer } from "@/components/nuvoryn/Footer";

export const Route = createFileRoute("/cookies")({
  component: CookiesPolicy,
});

function CookiesPolicy() {
  return (
    <div className="min-h-screen bg-[#051F20] text-white">
      <Nav actionButton={{ label: "Nuvoryn OS", href: "/#home" }} compact />
      <main className="pt-28 md:pt-32 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl pb-12 lg:pb-16">
          <div className="flex justify-start mb-6">
            <Link
              to="/#home"
              className="inline-flex items-center justify-center rounded-full bg-[#A3E635] px-6 py-3 text-sm font-semibold text-[#051F20] transition hover:bg-[#C7ED88]"
            >
              <span className="mr-2">←</span>
              Back to homepage
            </Link>
          </div>

          <section className="rounded-[2rem] border border-[#8EB69B]/20 bg-[#0b231f]/90 p-6 sm:p-10 lg:p-12 shadow-[0_30px_120px_rgba(0,0,0,0.45)]">
            <div className="rounded-[1.75rem] bg-[#051F20] border border-[#8EB69B]/10 p-6 sm:p-8 text-[#D9E5DD]/85 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.03)]">
              <div className="space-y-4">
                <div className="space-y-3">
                  <p className="text-sm uppercase tracking-[0.3em] text-[#8EB69B]">Cookies Policy</p>
                  <h1 className="text-4xl sm:text-5xl font-bold">Cookies Policy</h1>
                  <p className="text-sm text-[#D9E5DD]/80">Last updated: July 10, 2026</p>
                </div>

                <p>
                  This Cookies Policy explains what Cookies are and how We use them. You should read this policy so You can understand what type of cookies We use, or the information We collect using Cookies and how that information is used.
                </p>
                <p>
                  Cookies do not typically contain any information that personally identifies a user, but personal information that We store about You may be linked to the information stored in and obtained from Cookies.
                </p>
                <p>
                  For further information on how We use, store and keep your personal data secure, see our Privacy Policy, if and when We make it available within the Website or on our website.
                </p>
                <p>
                  We do not store sensitive personal information, such as mailing addresses, account passwords, etc. in the Cookies We use.
                </p>

                <div className="space-y-6">
                  <div className="space-y-3">
                    <h2 className="text-2xl font-semibold">Interpretation and Definitions</h2>
                    <h3 className="text-xl font-semibold">Interpretation</h3>
                    <p>
                      The words whose initial letters are capitalized have meanings defined under the following conditions. The following definitions shall have the same meaning regardless of whether they appear in singular or in plural.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-xl font-semibold">Definitions</h3>
                    <p>For the purposes of this Cookies Policy:</p>
                    <ul className="list-disc space-y-2 pl-6 text-[#D9E5DD]/90">
                      <li><strong>Company</strong> (referred to as either "the Company", "We", "Us" or "Our" in this Cookies Policy) refers to Nuvoryn, 255 S Hill Street, Los Angeles, CA 90012, USA.</li>
                      <li><strong>Cookies</strong> means small files that are placed on Your computer, mobile device or any other device by a website, containing details of your browsing history on that website among its many uses.</li>
                      <li><strong>Website</strong> refers to Nuvoryn.one, accessible from <a href="http://www.nuvoryn.one" className="text-[#A3E635] hover:text-[#D9E5DD] transition-colors">http://www.nuvoryn.one</a>.</li>
                      <li><strong>You</strong> means the individual accessing or using the Website, or a company, or any legal entity on behalf of which such individual is accessing or using the Website, as applicable.</li>
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <h2 className="text-2xl font-semibold">The use of the Cookies</h2>
                    <h3 className="text-xl font-semibold">Type of Cookies We Use</h3>
                    <p>
                      Cookies can be "Persistent" or "Session" Cookies. Persistent Cookies remain on your personal computer or mobile device when You go offline, while Session Cookies are deleted as soon as You close your web browser.
                    </p>
                    <p>
                      Where required by law, We will request your consent before using Cookies that are not strictly necessary. Strictly necessary Cookies are used to provide the Website and cannot be switched off in our systems.
                    </p>
                    <p>
                      We use both session and persistent Cookies for the purposes set out below:
                    </p>

                    <div className="space-y-4 pl-6 text-[#D9E5DD]/90">
                      <div>
                        <h4 className="text-lg font-semibold">Necessary / Essential Cookies</h4>
                        <p className="mt-2"><strong>Type:</strong> Session Cookies</p>
                        <p><strong>Administered by:</strong> Us</p>
                        <p>
                          <strong>Purpose:</strong> These Cookies are essential to provide You with services available through the Website and to enable You to use some of its features.
                        </p>
                        <p>
                          They help to authenticate users and prevent fraudulent use of user accounts. Without these Cookies, the services that You have asked for cannot be provided, and We only use these Cookies to provide You with those services.
                        </p>
                      </div>

                      <div>
                        <h4 className="text-lg font-semibold">Functionality Cookies</h4>
                        <p className="mt-2"><strong>Type:</strong> Persistent Cookies</p>
                        <p><strong>Administered by:</strong> Us</p>
                        <p>
                          <strong>Purpose:</strong> These Cookies allow Us to remember choices You make when You use the Website, such as remembering your login details or language preference.
                        </p>
                        <p>
                          The purpose of these Cookies is to provide You with a more personal experience and to avoid You having to re-enter your preferences every time You use the Website.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h2 className="text-2xl font-semibold">Your Choices Regarding Cookies</h2>
                    <p>
                      If You prefer to avoid the use of Cookies on the Website, first You must disable the use of Cookies in your browser and then delete the Cookies saved in your browser associated with the Website.
                    </p>
                    <p>
                      You may use this option for preventing the use of Cookies at any time.
                    </p>
                    <p>
                      If You do not accept Our Cookies, You may experience some inconvenience in your use of the Website and some features may not function properly.
                    </p>
                    <p>
                      If You'd like to delete Cookies or instruct your web browser to delete or refuse Cookies, please visit the help pages of your web browser.
                    </p>
                    <ul className="list-disc space-y-2 pl-6 text-[#D9E5DD]/90">
                      <li>
                        For the Chrome web browser, please visit this page from Google: <a href="https://support.google.com/accounts/answer/32050" className="text-[#A3E635] hover:text-[#D9E5DD] transition-colors">https://support.google.com/accounts/answer/32050</a>
                      </li>
                      <li>
                        For the Microsoft Edge browser, please visit this page from Microsoft: <a href="https://support.microsoft.com/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" className="text-[#A3E635] hover:text-[#D9E5DD] transition-colors">https://support.microsoft.com/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09</a>
                      </li>
                      <li>
                        For the Firefox web browser, please visit this page from Mozilla: <a href="https://support.mozilla.org/en-US/kb/delete-cookies-remove-info-websites-stored" className="text-[#A3E635] hover:text-[#D9E5DD] transition-colors">https://support.mozilla.org/en-US/kb/delete-cookies-remove-info-websites-stored</a>
                      </li>
                      <li>
                        For the Safari web browser, please visit this page from Apple: <a href="https://support.apple.com/guide/safari/manage-cookies-and-website-data-sfri11471/mac" className="text-[#A3E635] hover:text-[#D9E5DD] transition-colors">https://support.apple.com/guide/safari/manage-cookies-and-website-data-sfri11471/mac</a>
                      </li>
                      <li>
                        For any other web browser, please visit your web browser's official web pages.
                      </li>
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <h2 className="text-2xl font-semibold">Changes to this Cookies Policy</h2>
                    <p>
                      We may update this Cookies Policy from time to time. The "Last updated" date at the top indicates when it was last revised.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <h2 className="text-2xl font-semibold">Contact Us</h2>
                    <p>If you have any questions about this Cookies Policy, You can contact us:</p>
                    <ul className="list-disc pl-6 space-y-2 text-[#D9E5DD]/90">
                      <li>By email: <a href="mailto:help@nuvoryn.one" className="text-[#A3E635] hover:text-[#D9E5DD] transition-colors">help@nuvoryn.one</a></li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
