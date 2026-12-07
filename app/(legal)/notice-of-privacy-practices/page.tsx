import type { Metadata } from 'next'
import { pageMeta } from '@/lib/metadata'

// HIPAA Notice of Privacy Practices (45 CFR 164.520). A practice with a website has to post its notice
// there, and the consent form and training intake tell patients it is "posted on the website".
// The text is the notice word for word from Development/practice-better-migration/data/
// notice-of-privacy-practices.md (effective December 7, 2026); only the layout, the web links and the
// email link are added here. Change the wording in that file first, then here, never here alone.
// In the sitemap and linked from the footer so patients can find it (Lars, 2026-12-07).

export const metadata: Metadata = {
  title: { absolute: 'Notice of Privacy Practices | Threshold Health and Performance' },
  ...pageMeta({
    fullTitle: 'Notice of Privacy Practices | Threshold Health and Performance',
    description:
      'This notice describes how medical information about you may be used and disclosed and how you can get access to this information.',
    path: '/notice-of-privacy-practices',
  }),
}

const BODY_HTML = `<div class="legal-spaced" style="max-width:820px;margin:0 auto;padding:48px 24px;font-family:Nunito Sans,Helvetica,Arial,sans-serif;color:#1a1a2e;line-height:1.6">
<h1 style="font-family:Cormorant Garamond,Georgia,serif;font-size:2.4rem;color:#7002AB">Notice of Privacy Practices</h1>
<p><strong>Dr. Lars Stevenson PT, DPT, CSCS</strong><br>
Dr. Lars Health Consulting Inc., doing business as Threshold Health and Performance<br>
1908 Reston Metro Plaza, Reston, VA 20190<br>
<a href="mailto:dr.lars@thresholdhp.com">dr.lars@thresholdhp.com</a> · (402) 536-0203</p>
<p><strong>THIS NOTICE DESCRIBES HOW MEDICAL INFORMATION ABOUT YOU MAY BE USED AND DISCLOSED AND HOW YOU CAN GET ACCESS TO THIS INFORMATION. PLEASE REVIEW IT CAREFULLY.</strong></p>
<p>Effective date: December 7, 2026</p>
<h2>Your rights</h2>
<p>When it comes to your health information, you have certain rights. This section explains your rights and some of our responsibilities to help you.</p>
<p><strong>Get a copy of your health record.</strong> You can ask to see or get a paper or electronic copy of your health record and other health information we have about you. You may specifically request an audit trail showing what was added, deleted or changed in your record, subject to the limits of Virginia law. Send or bring us a signed, dated written request. Tell us what records you want, whether you want paper or electronic copies, and who should receive them. If you are requesting someone else's records, include proof that you may receive them. You can use the client portal, mail the request to the address above, or hand it to us at a visit. Contact us for help or to ask to inspect your records. Within 30 days of receiving your written request, we will provide the copy or access, or tell you in writing why we cannot. You may ask us to send an electronic copy of information in your electronic health record to a person you name in a signed written request. For other disclosures to people you name, ask us about the written authorization process. There is no charge to view your record, download it from the client portal, or have us send it to another provider treating you. We may charge a reasonable, cost-based fee for other copies when the law permits.</p>
<p><strong>Ask us to correct your health record.</strong> You can ask us to correct health information you think is incorrect or incomplete. Ask in writing and tell us what is wrong and why. We act on your request within 60 days. If we need more time and the law allows it, we will tell you in writing. If we deny the request, we will explain why in writing.</p>
<p><strong>Request confidential communications.</strong> You can ask us to contact you in a specific way (for example, home or office phone) or to send mail to a different address. We will say "yes" to all reasonable requests.</p>
<p><strong>Ask us to limit what we use or share.</strong> You can ask us not to use or share certain health information for treatment, payment, or our operations. We are not required to agree to your request, and we may say "no" if it would affect your care. If you pay for a service or health care item out of pocket in full, you can ask us not to share that information with your health insurer for payment or our operations. We will say "yes" unless a law requires us to share that information.</p>
<p><strong>Get a list of those with whom we have shared information.</strong> You can ask for a list (accounting) of the times we have shared your health information for six years before the date you ask, who we shared it with, and why. We will include all disclosures except those about treatment, payment, and health care operations, and certain other disclosures (such as any you asked us to make). The first accounting in any 12-month period is free. If we charge a reasonable, cost-based fee for another one in that period, we will tell you the amount first and give you a chance to change or withdraw your request.</p>
<p><strong>Get a copy of this privacy notice.</strong> We will give you a paper copy of this notice on request, even if you agreed to receive it electronically.</p>
<p><strong>Choose someone to act for you.</strong> If you have given someone medical power of attorney or if someone is your legal guardian, that person can exercise your rights and make choices about your health information. If the patient is under 18, a parent or legal guardian generally exercises these rights and makes these choices for the patient. We will make sure the person has this authority and can act for you before we take any action.</p>
<p><strong>File a complaint if you feel your rights are violated.</strong> You can complain if you feel we have violated your rights by contacting Dr. Lars Stevenson using the information at the top of this notice. You can file a complaint with the U.S. Department of Health and Human Services Office for Civil Rights by sending a letter to 200 Independence Avenue, S.W., Washington, D.C. 20201, calling 1-877-696-6775, or visiting <a href="https://www.hhs.gov/hipaa/filing-a-complaint/">www.hhs.gov/hipaa/filing-a-complaint/</a>. We will not retaliate against you for filing a complaint.</p>
<h2>Your choices</h2>
<p>For certain health information, you can tell us your choices about what we share. If you have a clear preference for how we share your information in the situations described below, talk to us. Tell us what you want us to do, and we will follow your instructions.</p>
<p>In these cases, you have both the right and choice to tell us to:</p>
<ul style="padding-left:1.25rem">
<li style="margin-bottom:.5rem">share information with your family, close friends, or others involved in your care;</li>
<li style="margin-bottom:.5rem">share information in a disaster relief situation.</li>
</ul>
<p>If you are not able to tell us your preference, for example if you are unconscious, we may go ahead and share your information if we believe it is in your best interest. We may also share your information when needed to lessen a serious and imminent threat to health or safety.</p>
<p>In these cases we never share your information unless you give us written permission:</p>
<ul style="padding-left:1.25rem">
<li style="margin-bottom:.5rem">marketing purposes;</li>
<li style="margin-bottom:.5rem">sale of your information.</li>
</ul>
<p>Your photos, video or likeness are used on the website or social media only if you give separate written permission (a separate, optional Authorization to Use Photos, Video and Recordings on the Website and Social Media), and you can withdraw it in writing at any time.</p>
<h2>Our uses and disclosures</h2>
<p><strong>How do we typically use or share your health information?</strong> We typically use or share your health information in the following ways.</p>
<p><strong>Treat you.</strong> We can use your health information and share it with other professionals who are treating you. <em>Example: A doctor treating you for an injury asks about your physical therapy progress, or we send your initial evaluation and history to the practitioner you named in the direct access section of your Patient Consent and Practice Policies form.</em></p>
<p><strong>Run our practice.</strong> We can use and share your health information to run our practice, improve your care, and contact you when necessary. <em>Example: We use your health information to schedule appointments, send reminders, and keep records in our practice management system.</em></p>
<p><strong>Bill for your services.</strong> We can use and share your health information to bill and get payment for services. <em>Example: If you ask, we give you a superbill to submit to your health insurance plan, and we process your card payments.</em></p>
<p><strong>Business associates.</strong> We use outside companies to help run the practice, such as our practice management and records system (including its note-taking and transcription tool), our dictation service and our business email service. They may receive your health information only to do this work, and they must sign an agreement to protect it. Our card payment processor receives only what it needs to take your payment, not your notes or diagnosis.</p>
<p><strong>How else can we use or share your health information?</strong> We are allowed or required to share your information in other ways, usually in ways that contribute to the public good, such as public health and research. We have to meet many conditions in the law before we can share your information for these purposes. For more information see <a href="https://www.hhs.gov/hipaa/for-individuals/">www.hhs.gov/hipaa/for-individuals/</a>.</p>
<ul style="padding-left:1.25rem">
<li style="margin-bottom:.75rem"><strong>Help with public health and safety issues:</strong> preventing disease, helping with product recalls, reporting adverse reactions to medications or devices, reporting suspected abuse, neglect, or domestic violence, and preventing or reducing a serious threat to anyone's health or safety.</li>
<li style="margin-bottom:.75rem"><strong>Do research:</strong> we can use or share your information for health research, under the conditions the law sets.</li>
<li style="margin-bottom:.75rem"><strong>Comply with the law:</strong> we will share information about you if state or federal laws require it, including with the Department of Health and Human Services if it wants to see that we are complying with federal privacy law.</li>
<li style="margin-bottom:.75rem"><strong>Respond to organ and tissue donation requests:</strong> we can share health information about you with organ procurement organizations.</li>
<li style="margin-bottom:.75rem"><strong>Work with a medical examiner or funeral director:</strong> we can share health information with a coroner, medical examiner, or funeral director when an individual dies.</li>
<li style="margin-bottom:.75rem"><strong>Address workers' compensation, law enforcement, and other government requests:</strong> for workers' compensation claims; for law enforcement purposes or with a law enforcement official; with health oversight agencies for activities authorized by law, including the Virginia Board of Physical Therapy; and for special government functions such as military, national security, and presidential protective services.</li>
<li style="margin-bottom:.75rem"><strong>Respond to lawsuits and legal actions:</strong> we can share health information about you in response to a court or administrative order, or in response to a subpoena. In most cases, Virginia law requires whoever subpoenas your records to give you or your lawyer a copy of the request for the subpoena, or of the subpoena itself if an attorney issued it. You generally have 15 days from the date of the request or attorney-issued subpoena to ask the court or administrative agency to block it. If we receive notice of an objection, we send the records under seal to the clerk while the objection is decided. Otherwise we release the records only after we receive written confirmation that the time to object passed with no objection, or that the court or agency has ruled, unless an exception in the law applies (Va. Code 32.1-127.1:03(H)).</li>
</ul>
<p><strong>Substance use disorder records.</strong> If we have records about you from a federally assisted substance use disorder treatment program covered by 42 CFR Part 2, we will not use or share those records, or testimony about what is in them, in any civil, criminal, administrative or legislative investigation or proceeding against you without your written consent or a court order that meets Part 2 requirements. Those requirements include notice and an opportunity for you or the record holder to be heard. Disclosure under the order also requires a subpoena or other legal requirement compelling disclosure. We follow the other limits that law places on those records.</p>
<p><strong>Virginia law.</strong> Where Virginia law gives your health records more protection than federal law, we follow Virginia law.</p>
<h2>Our responsibilities</h2>
<ul style="padding-left:1.25rem">
<li style="margin-bottom:.75rem">We are required by law to maintain the privacy and security of your protected health information.</li>
<li style="margin-bottom:.75rem">We will notify you as required by law if a breach involves your unsecured health information.</li>
<li style="margin-bottom:.75rem">We must follow the duties and privacy practices described in this notice and give you a copy of it.</li>
<li style="margin-bottom:.75rem">We will not use or share your information other than as described here unless you tell us we can in writing. If you tell us we can, you may change your mind at any time. Let us know in writing if you change your mind.</li>
</ul>
<p>For more information see <a href="https://www.hhs.gov/hipaa/for-individuals/notice-privacy-practices/">www.hhs.gov/hipaa/for-individuals/notice-privacy-practices/</a>.</p>
<h2>Changes to the terms of this notice</h2>
<p>We can change the terms of this notice, and the changes will apply to all information we have about you. The new notice will be available upon request, at our office, and on our website.</p>
<h2>Contact</h2>
<p>Privacy questions, requests and complaints: Dr. Lars Stevenson, Privacy Officer, Dr. Lars Health Consulting Inc., doing business as Threshold Health and Performance, 1908 Reston Metro Plaza, Reston, VA 20190 · <a href="mailto:dr.lars@thresholdhp.com">dr.lars@thresholdhp.com</a> · (402) 536-0203. You may ask to discuss this notice with the Privacy Officer at the phone number or email above.</p>
</div>`

export default function NoticeOfPrivacyPracticesPage() {
  return <div dangerouslySetInnerHTML={{ __html: BODY_HTML }} />
}
