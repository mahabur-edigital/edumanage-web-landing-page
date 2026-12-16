import { useEffect } from 'react'
import { ArrowLeft, FileText, ShieldCheck } from 'lucide-react'
import BlogHeader from '../components/BlogHeader'
import Footer from '../components/Footer'

interface LegalPageProps {
  documentType: 'privacy' | 'terms' | 'refund'
}

const documentContent = {
  privacy: {
    title: 'Privacy Policy',
    description: 'Privacy policy for IEMS – Indian Education Management System.',
    date: 'Last Updated: 10 December 2026',
    body: `PRIVACY POLICYF

IEMS – Indian Education Management System

Last Updated: 10 December 2026

1. Introduction

RAFS eDigital Technologies Pvt. Ltd. ("Company", "we", "our", or "us") is committed to protecting the privacy and personal information of individuals who use our IEMS platform.

IEMS ("Indian Education Management System") is an education technology platform designed to help schools, colleges, educational institutions, teachers, students and parents manage academic and administrative activities digitally.

This Privacy Policy explains how we collect, use, store, process, share and protect personal information when you access or use our website, applications, software, services and associated features available through https://iems.app (collectively referred to as the "Services").

By accessing or using our Services, you acknowledge that you have read this Privacy Policy. Where consent is required by applicable law, we will obtain it through an appropriate process.

2. Scope of This Privacy Policy

This Privacy Policy applies to:

- Students and their parents or legal guardians.
- Teachers, faculty members and school staff.
- School, college and institute administrators.
- Educational institutions and their authorised representatives.
- Visitors to our website.
- Individuals who communicate with our customer support team.

3. Information We Collect

Depending on the services and modules used by an educational institution, we may collect the following categories of information.

A. Personal and Contact Information

- Full name of students, parents, teachers and staff.
- Mobile number and email address.
- Residential address.
- Date of birth and gender, where required.
- Parent or guardian details.
- Emergency contact information.

B. Student and Academic Information

- Student admission and registration numbers.
- Class, section, course and academic details.
- Roll number and student identification details.
- Examination results, grades and academic performance.
- Certificates and educational records.
- Homework, assignments and academic activities.

C. Attendance Information

- Student attendance records.
- Teacher and staff attendance records.
- Attendance dates and timestamps.
- Check-in and check-out records.
- Device-generated attendance information.
- Attendance reports and related notifications.

D. Biometric and Device Information

Where an institution enables biometric attendance integration, the platform may process attendance-related information received from compatible biometric devices.

Depending on the device and configuration, this may include:

- Device identification and serial numbers.
- Attendance logs and timestamps.
- Device-generated user identification numbers.
- Biometric verification information or templates, where specifically enabled.

Biometric information will only be processed where necessary for an enabled service and subject to applicable legal requirements and appropriate permissions.

E. Financial and Fee Information

- Student fee records.
- Payment status and transaction references.
- Fee receipts and invoices.
- Outstanding balances.
- Payment history and related accounting information.

Payment card details, banking credentials and other sensitive payment information are handled by the relevant payment service provider where applicable. We do not intend to collect such credentials directly unless a specific service requires it.

F. Technical and Device Information

When you access our website or applications, we may collect:

- IP address.
- Browser type and version.
- Operating system.
- Device information.
- Login dates and times.
- Application usage information.
- Technical logs and diagnostic information.

G. Communication Information

We may collect information you provide when communicating with us through email, telephone, website forms, customer support or other communication channels.

4. How We Use Your Information

We may use collected information for the following purposes:

1. To provide and operate the IEMS education management platform.
2. To create and manage student, parent, teacher and administrator accounts.
3. To manage admissions and academic records.
4. To record and monitor student and staff attendance.
5. To integrate supported biometric attendance devices.
6. To send attendance alerts and notifications to parents or guardians.
7. To manage student fees, invoices, receipts and payment records.
8. To provide examination results, reports and academic information.
9. To send OTPs, account verification messages and security notifications.
10. To provide technical assistance and customer support.
11. To maintain platform security and prevent unauthorised access.
12. To improve our products, services and user experience.
13. To comply with applicable laws and legal obligations.

We will not use personal information for purposes unrelated to the stated purposes without an appropriate lawful basis.

5. Sharing and Disclosure of Information

We do not sell users' personal information to third parties.

However, we may share or disclose information in the following circumstances:

A. Educational Institutions

Student, parent, teacher and staff information may be accessible to authorised representatives of the educational institution using the IEMS platform.

B. Service Providers

We may work with trusted third-party service providers for:

- Cloud hosting and data storage.
- SMS and OTP delivery.
- WhatsApp notifications.
- Email communication.
- Payment processing.
- Technical maintenance and support.
- Security and analytics services.

Such providers may process information on our behalf for the relevant service.

C. Legal Requirements

We may disclose information where required by applicable law, court orders, government authorities or other lawful requests.

D. Business Transactions

In the event of a merger, acquisition, restructuring or transfer of business assets, information may be transferred subject to applicable legal requirements and appropriate safeguards.

6. Cookies and Tracking Technologies

Our website and platform may use cookies and similar technologies to:

- Maintain login sessions.
- Improve website functionality.
- Remember user preferences.
- Understand website usage.
- Improve performance and security.

Users can manage or disable cookies through their browser settings. Certain platform features may not function properly if cookies are disabled.

7. Data Security

We take reasonable technical and organisational measures to protect personal information against:

- Unauthorised access.
- Accidental loss or destruction.
- Unauthorised disclosure.
- Modification or misuse.
- Security breaches.

Depending on the services and technical configuration, security measures may include access controls, authentication mechanisms, secure communication protocols, backups, monitoring and other safeguards.

Users are responsible for maintaining the confidentiality of their login credentials and passwords.

Although we take reasonable steps to protect information, no internet-based system can guarantee absolute security.

8. Data Retention and Deletion

We retain personal information only for as long as necessary to:

- Provide the requested services.
- Maintain educational and administrative records.
- Fulfil contractual obligations.
- Comply with applicable legal requirements.
- Resolve disputes and enforce agreements.
- Maintain security and operational records.

When information is no longer required, we will take appropriate steps to delete or anonymise it, subject to applicable legal retention requirements.

Where an educational institution controls student records, requests concerning those records may need to be directed to the institution.

9. Children's Privacy and Student Information

IEMS is designed for educational institutions and may process personal information relating to students who are under 18 years of age.

We recognise the importance of protecting children's personal information.

Accordingly:

- Student information should be provided or authorised by the educational institution and the appropriate parent or legal guardian, as applicable.
- Required parental or guardian consent will be obtained in accordance with applicable laws.
- Student information will be used only for legitimate educational, administrative, safety and service-related purposes.
- We do not knowingly use children's personal information for unauthorised commercial advertising.
- Access to student information should be restricted to authorised users.

Parents and legal guardians may contact us or the relevant educational institution regarding their child's personal information.

10. Third-Party Services and External Links

Our platform may integrate with or provide links to third-party websites, applications and services, including payment gateways, messaging providers, cloud hosting providers and biometric device manufacturers.

These third-party services operate under their own privacy policies and terms of service.

RAFS eDigital Technologies Pvt. Ltd. is not responsible for the independent privacy practices of third-party websites or services.

We encourage users to review the applicable third-party privacy policies before using those services.

11. User Rights and Choices

Subject to applicable laws, users may have the right to:

- Request information about the personal data being processed.
- Request correction of inaccurate or incomplete information.
- Request updating of personal information.
- Request deletion of personal information where legally permissible.
- Withdraw consent where processing is based on consent.
- Raise concerns regarding the processing of personal information.
- Nominate another individual to exercise applicable rights where permitted by law.

Requests can be submitted using the contact details provided in this Privacy Policy.

We may request reasonable information to verify the identity and authority of the person making a request.

Where information is necessary for providing essential platform services or must be retained under applicable law, certain requests may be subject to limitations.

12. Withdrawal of Consent

Where we process personal information based on consent, users may withdraw their consent by contacting us.

For student information managed by an educational institution, parents or guardians may also need to contact the relevant institution.

Withdrawal of consent will not affect the lawfulness of processing carried out before withdrawal. It may also affect access to certain services or features.

13. Data Breach and Security Incidents

In the event of a personal data breach, we will take appropriate steps to investigate, contain and address the incident.

Where required by applicable law, we will notify affected individuals and relevant authorities within the prescribed timelines and provide information about the incident and recommended protective measures.

14. Changes to This Privacy Policy

We may update this Privacy Policy from time to time to reflect changes in our services, technology, business operations or applicable laws.

Any updated version will be published on our website:

https://iems.app

The revised policy will become effective from the date mentioned in the updated version.

Users are encouraged to review this page periodically.

15. Governing Law and Jurisdiction

This Privacy Policy shall be governed by and interpreted in accordance with the laws of India.

Any disputes arising in connection with this Privacy Policy shall be subject to the jurisdiction of the competent courts in Kolkata, West Bengal, India, subject to applicable law.

16. Applicable Data Protection Laws

We aim to handle personal information in accordance with applicable Indian data protection and information technology laws, including:

- Information Technology Act, 2000.
- Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011, to the extent applicable.
- Digital Personal Data Protection Act, 2023.
- Digital Personal Data Protection Rules, 2025, as and when the relevant provisions become applicable.

17. Contact Us

If you have any questions, concerns, complaints or requests relating to this Privacy Policy or the processing of your personal information, please contact us:

Company Name: RAFS eDigital Technologies Pvt. Ltd.

Brand Name: IEMS – Indian Education Management System

Email: iems.edtech@gmail.com

Mobile: +91 7001007044

Website: https://iems.app

Location: Kolkata, West Bengal, India.

---

© 2026 RAFS eDigital Technologies Pvt. Ltd. All Rights Reserved.

IEMS – Empowering Educational Institutions Through Digital Technology.`,
  },
  refund: {
title: 'Refund & Cancellation Policy',
description: 'Refund and cancellation policy for IEMS – Indian Education Management System.',
date: 'Last Updated: 10 December 2026',
body: `REFUND & CANCELLATION POLICY

iEMS – Indian Education Management Solutions

Last Updated: 10 December 2026

1. Introduction

This Refund & Cancellation Policy governs subscription purchases, payments, cancellations and refund requests for iEMS – Indian Education Management Solutions, operated by RAFS eDigital Technologies Pvt. Ltd. ("Company", "we", "our" or "us").

By purchasing or subscribing to our services through https://iems.app, you agree to the terms outlined in this policy.

2. Subscription and Payment

iEMS offers digital software solutions and subscription-based services to schools, colleges, coaching centres and other educational institutions.

- Subscription plans may be available on daily, monthly, yearly or multi-year billing cycles.
- All subscription fees must be paid in advance unless otherwise agreed in writing.
- Applicable GST and other statutory taxes will be charged additionally.
- Additional services, customisation, installation, integrations and technical support may attract separate charges.
- Subscription activation is subject to successful payment verification.

3. Refund Policy

Since iEMS provides digital software subscriptions and access to online services, subscription payments are generally non-refundable once the subscription has been activated.

However, refund requests may be considered in the following circumstances:

1. Duplicate Payment: If the customer accidentally makes multiple payments for the same subscription or invoice.
2. Failed Transaction: If the payment amount is deducted but the subscription is not activated and the transaction is not automatically reversed.
3. Incorrect Billing: If an incorrect amount is charged due to a verified billing error by the Company.
4. Service Non-Delivery: If the Company fails to provide the purchased service due to reasons directly attributable to the Company and the issue cannot reasonably be resolved.

All refund requests will be reviewed and approved or rejected based on the circumstances, applicable agreements and legal requirements.

4. Non-Refundable Conditions

Refunds will generally not be provided in the following situations, except where required by applicable law:

- Subscription services have already been activated.
- The customer decides to discontinue using the software.
- The Institution does not use the subscribed services.
- The customer changes their mind after purchasing a subscription.
- The subscription period has expired.
- The customer fails to renew the subscription on time.
- The customer violates the Terms & Conditions.
- The customer requests cancellation due to internal administrative or management decisions.

5. Cancellation Policy

Customers may request cancellation of their subscriptions by contacting our official support team.

The following conditions apply:

- Cancellation requests must be submitted through our official email address.
- Cancellation will not automatically entitle the customer to a refund.
- Cancellation of an active subscription will generally take effect at the end of the current subscription period, unless otherwise agreed.
- Access to paid features may be discontinued after the subscription expires or is terminated.
- Any outstanding invoices or payment obligations must be cleared.

6. Free Trial and Promotional Offers

Where free trials, discounts or promotional subscriptions are offered:

- Promotional offers are subject to their stated terms and validity.
- Free trial access may be restricted or discontinued after the trial period.
- Promotional subscriptions are generally non-refundable once activated, subject to applicable law.
- Discounts cannot be combined unless expressly permitted.
- The Company reserves the right to modify or discontinue promotional offers in accordance with applicable law.

7. Refund Processing Time

Approved refunds will generally be initiated within 7–10 business days after approval.

The actual time taken for the amount to reflect in the customer's account may depend on the bank, payment gateway or original payment method.

Refunds will normally be processed using the original payment method wherever possible.

8. Refund Request Procedure

To submit a refund or cancellation request, customers must contact us using the official email address.

Please provide the following information:

- Institution or Customer Name.
- Registered Mobile Number.
- Registered Email Address.
- Invoice or Subscription ID.
- Payment Transaction ID.
- Payment Date.
- Amount Paid.
- Reason for Refund or Cancellation.
- Relevant payment proof, if applicable.

Incomplete requests may require additional information before processing.

9. Subscription Expiry and Renewal

Customers are responsible for monitoring their subscription validity and renewal dates.

Upon subscription expiry:

- Paid features may be suspended or restricted.
- Access may be restored after successful renewal.
- Applicable renewal charges will be communicated before payment.
- Expired subscriptions will not automatically qualify for a refund.

10. Institution-Collected Fees

If an educational institution uses iEMS to manage student fee collection, the refund and cancellation policies for fees collected from students or parents shall be determined by the respective institution.

RAFS eDigital Technologies Pvt. Ltd. is not responsible for independently approving or processing refunds of institutional fees unless expressly agreed in writing.

11. Policy Amendments

RAFS eDigital Technologies Pvt. Ltd. reserves the right to modify or update this Refund & Cancellation Policy from time to time.

Any revised policy will be published on:

https://iems.app

Customers are encouraged to review this page periodically.

12. Contact Us

For refund requests, subscription cancellation, payment issues or other queries, please contact:

Company Name: RAFS eDigital Technologies Pvt. Ltd.

Brand Name: iEMS – Indian Education Management Solutions

Email: iEMS.edtech@gmail.com

Mobile: +91 7001007044

Website: https://iems.app

Location: Kolkata, West Bengal, India.

---

© 2026 RAFS eDigital Technologies Pvt. Ltd. All Rights Reserved.

iEMS – Empowering Educational Institutions Through Digital Technology.`,
  },
  terms: {
    title: 'Terms and Conditions',
    description: 'Terms and conditions for IEMS – Indian Education Management System.',
    date: 'Last Updated: 10 December 2026',
    body: `TERMS AND CONDITIONS

IEMS – Indian Education Management System

Last Updated: 10 December 2026

1. Introduction

These Terms and Conditions ("Terms") govern access to and use of the website https://iems.app, associated applications, dashboards, software and services (collectively referred to as the "Platform"), owned, managed and operated by RAFS eDigital Technologies Pvt. Ltd. ("Company", "we", "us" or "our").

The Company provides its education technology platform under the brand name IEMS – Indian Education Management System.

The Platform is designed to help schools, colleges, coaching centres and other educational institutions manage their academic, administrative and operational activities digitally.

By registering, accessing or using the Platform, you ("User", "you" or "your") agree to comply with these Terms and our Privacy Policy.

If you do not agree with these Terms, you must discontinue using the Platform and its Services.

2. Definitions

For the purposes of these Terms:

"Company" means RAFS eDigital Technologies Pvt. Ltd.

"Brand" means IEMS – Indian Education Management System.

"Platform" means the IEMS website, web applications, mobile applications, dashboards, software and related digital infrastructure.

"Services" means the software and technology services provided through IEMS, including school management, student management, attendance management, fee management, staff management, examination management, notifications, reporting and other available modules.

"Institution" means any school, college, coaching centre, educational organisation or other entity registered to use IEMS.

"Administrator" means an authorised person appointed by an Institution to manage its account and activities on the Platform.

"User" means any authorised individual accessing the Platform, including students, parents, guardians, teachers, staff members and administrators.

"Subscription" means the paid or free access plan selected by an Institution or customer for using the Services.

"User Data" means information, records, documents and other content submitted, uploaded or generated by Users through the Platform.

3. Acceptance of Terms

By accessing or using IEMS, you acknowledge that:

1. You have read and understood these Terms.
2. You agree to comply with the applicable terms, policies and guidelines.
3. You will provide accurate and complete information during registration.
4. You will use the Platform only for lawful and authorised purposes.
5. You understand that additional terms may apply to specific services or subscription plans.

These Terms, together with the Privacy Policy and applicable service or subscription agreements, form the agreement governing your use of the Platform.

These Terms may constitute electronic records under applicable Indian information technology laws and do not require a physical signature unless otherwise required by law.

4. Eligibility and Authorised Use

A. Educational Institutions

An Institution using IEMS must:

- Be legally established or otherwise authorised to provide educational services.
- Provide accurate institutional and registration information.
- Appoint authorised administrators.
- Ensure that its users access the Platform only for legitimate purposes.
- Obtain required permissions and consents for processing personal information.

B. Individual Users

Individual Users must provide accurate information and use the Platform in accordance with their role and permissions.

C. Minors and Students

Students under 18 years of age may use the Platform under the supervision and authorisation of their educational institution and, where applicable, their parent or legal guardian.

Students are not authorised to independently enter into paid subscription agreements unless legally permitted.

D. Authorised Representatives

Any person registering or managing an institutional account on behalf of an Institution confirms that they have the necessary authority to accept these Terms on behalf of that Institution.

5. Registration and Account Security

To use certain Services, Users may be required to create an account and provide information such as:

- Name and contact information.
- Mobile number and email address.
- Institutional identification.
- Login credentials.
- Other information required for the relevant service.

Users agree to:

1. Provide correct and updated information.
2. Maintain the confidentiality of login credentials.
3. Avoid sharing passwords or OTPs with unauthorised persons.
4. Notify the Company immediately of suspected unauthorised account access.
5. Ensure that accounts are accessed only by authorised individuals.

The Institution is responsible for managing its administrators, user roles and access permissions.

The Company reserves the right to suspend or restrict accounts containing false information, suspected fraudulent activity or violations of these Terms.

6. Scope of Services

IEMS provides digital education management and administrative software solutions, which may include the following modules:

A. Student Management

- Student registration and admission.
- Student profiles and records.
- Class and section management.
- Student history and academic records.

B. Attendance Management

- Student attendance tracking.
- Teacher and staff attendance.
- Biometric attendance integration.
- Attendance reports and summaries.
- Parent attendance notifications.

C. Academic Management

- Class and subject management.
- Examination management.
- Marks and grades.
- Results and progress reports.
- Homework and assignments.

D. Fee Management

- Fee structures and collection records.
- Payment tracking.
- Receipts and invoices.
- Outstanding fee reports.

E. Staff Management

- Teacher and employee profiles.
- Staff attendance.
- Leave management.
- Staff-related administrative records.

F. Communication and Notifications

- SMS and OTP services.
- WhatsApp notifications.
- Email notifications.
- Notices and announcements.
- Parent-teacher communication features.

G. Reports and Administration

- Institutional dashboards.
- Academic reports.
- Attendance reports.
- Administrative reports.
- Other available management tools.

The availability of individual modules depends on the selected subscription plan, institutional configuration and technical compatibility.

The Company may introduce, update, modify or discontinue features in accordance with these Terms and applicable law.

7. Subscription Plans and Fees

IEMS may offer free and paid subscription plans.

The subscription price, duration, number of permitted users, available modules and other applicable conditions will be communicated through the website, quotation, invoice or separate subscription agreement.

The following conditions apply:

1. Institutions must select a subscription plan before accessing paid features.
2. Subscription fees must be paid according to the agreed payment schedule.
3. Applicable GST and other statutory taxes will be charged separately, wherever applicable.
4. Any additional services, customisation, installation or integration may attract additional charges.
5. Subscription access is subject to successful payment and activation.
6. Promotional offers and discounts are subject to their respective validity and conditions.

The Company reserves the right to revise subscription prices for future subscription periods by providing reasonable prior notice.

Any price change applicable to an existing subscription will be governed by the applicable subscription agreement and law.

8. Payment Terms

Payments may be made through the payment methods made available by the Company.

Users agree that:

- Payments must be made using authorised payment methods.
- Payment confirmations and transaction references should be retained.
- The Company may use third-party payment gateways or service providers.
- Payment gateway charges, where applicable, may be charged separately.
- Institutions are responsible for verifying payment details before completing transactions.

The Company shall not be responsible for payment failures, banking delays or transaction issues caused by third-party banks, payment gateways or financial service providers.

Where a payment is debited but the corresponding subscription is not activated, the User should contact customer support with the transaction reference.

9. Subscription Renewal, Expiry and Suspension

Subscriptions will remain active for the period specified in the selected plan or subscription agreement.

Upon expiry:

1. Access to paid features may be restricted or suspended.
2. Institutions may be required to renew their subscriptions.
3. Certain records or reports may become unavailable until renewal, depending on the service configuration.
4. Continued access will be subject to applicable renewal charges.

The Company may suspend or restrict access where:

- Subscription payments remain outstanding.
- The User violates these Terms.
- Fraudulent or unauthorised activity is detected.
- The Platform faces a security risk.
- Suspension is required by law or a competent authority.

Where reasonably possible, the Company will provide notice before suspension, except where immediate action is necessary for security, legal or operational reasons.

10. Cancellation and Refund Policy

A. Subscription Cancellation

Institutions may request cancellation of their subscriptions by contacting the Company through the official contact details.

Cancellation requests will be processed in accordance with the applicable subscription agreement.

B. Refunds

Unless expressly stated otherwise in a written agreement or required by applicable law:

- Subscription fees are generally non-refundable once the subscription has been activated.
- Fees paid for services already delivered are not refundable merely because the User stops using the Platform.
- Refunds for duplicate payments, incorrect charges or failed transactions will be reviewed individually.
- Approved refunds will be processed through the original payment method or another mutually agreed method.

C. Duplicate Payments

If an Institution makes duplicate payments for the same subscription or invoice, it may request verification and adjustment or refund of the excess amount.

D. Institution-Collected Fees

Where an Institution uses IEMS to manage student fee collections, the Institution's own fee refund and cancellation policies will apply to amounts collected on its behalf.

The Company is not responsible for determining or approving an Institution's student fee refund decisions.

11. Responsibilities of Educational Institutions

The Institution is responsible for:

1. Providing accurate student, parent, teacher and staff information.
2. Ensuring that information uploaded to IEMS is lawfully collected.
3. Obtaining required parental, guardian or user permissions.
4. Maintaining appropriate administrator and user access controls.
5. Verifying attendance, academic and fee records.
6. Maintaining the accuracy of institutional data.
7. Informing Users about the institution's use of IEMS.
8. Complying with applicable educational, privacy and data protection laws.
9. Informing the Company of any suspected misuse or security incident involving the institutional account.

The Institution must not upload unlawful, misleading, defamatory or unauthorised content.

12. Biometric Attendance and Device Integration

IEMS may support integration with compatible biometric attendance devices and third-party attendance systems.

Such integrations may include fingerprint, facial recognition, iris or other supported authentication technologies, depending on the device and configuration.

The Institution acknowledges that:

- Device compatibility depends on the hardware, firmware, network and integration requirements.
- Attendance records may depend on the accuracy and functioning of connected devices.
- Device-generated information may require verification by the Institution.
- The Institution is responsible for obtaining appropriate permissions and consent before enabling biometric attendance.
- The Institution must ensure that biometric processing complies with applicable data protection laws.
- Device manufacturers and third-party service providers may operate under separate terms and policies.

The Company does not guarantee uninterrupted operation of third-party biometric devices or hardware.

13. User Data and Data Ownership

The Institution or relevant lawful data owner retains its rights in the information and records submitted to the Platform.

The Company does not claim ownership of student records, academic records, institutional documents or other User Data merely because such information is stored or processed through IEMS.

The Company may process User Data to:

- Provide and maintain the Services.
- Generate reports and dashboards.
- Perform backups and security monitoring.
- Provide technical support.
- Comply with legal obligations.

The Company will handle personal information in accordance with its Privacy Policy and applicable laws.

Institutions are responsible for ensuring that they have the necessary legal authority to submit and process information through the Platform.

14. Privacy and Personal Information

Use of IEMS is also governed by our Privacy Policy, available at:

https://iems.app

By using the Platform, Users acknowledge that personal information may be collected and processed as described in the Privacy Policy.

The Company and the Institution shall comply with their respective obligations under applicable Indian data protection and information technology laws.

Users may contact the Company for questions or requests relating to personal information.

15. Intellectual Property Rights

All intellectual property rights in the IEMS Platform, including but not limited to:

- Software and source code.
- Website design and layouts.
- Logos and trademarks.
- Graphics and visual elements.
- Platform architecture.
- Databases and software components.
- Documentation and technical materials.
- Proprietary features and functionalities.

belong to RAFS eDigital Technologies Pvt. Ltd. or its respective licensors.

Subject to these Terms and successful subscription activation, the Company grants the Institution a limited, non-exclusive, non-transferable and revocable right to access and use the Platform for its internal educational and administrative purposes during the subscription period.

No ownership rights are transferred to Users.

Users must not:

1. Copy or reproduce the Platform without written permission.
2. Reverse engineer, decompile or attempt to extract source code.
3. Modify or create derivative software based on the Platform.
4. Resell, sublicense or commercially distribute the Platform without written authorisation.
5. Remove copyright notices, trademarks or proprietary information.
6. Use Company intellectual property without prior written permission.

16. Acceptable Use and Prohibited Activities

Users shall not:

- Use the Platform for unlawful activities.
- Upload viruses, malware or malicious software.
- Attempt unauthorised access to other accounts.
- Interfere with Platform security or infrastructure.
- Access data belonging to another Institution without permission.
- Copy or scrape Platform content through unauthorised automated tools.
- Misuse student or parent information.
- Impersonate another individual or organisation.
- Upload false, misleading, abusive or illegal content.
- Use the Platform to distribute spam or unauthorised communications.
- Circumvent subscription restrictions or access controls.

The Company may investigate suspected violations and take appropriate action, including restricting or terminating access.

17. Third-Party Services and Integrations

The Platform may integrate with external services, including:

- SMS and OTP providers.
- WhatsApp Business services.
- Email delivery services.
- Payment gateways.
- Cloud hosting providers.
- Biometric attendance devices.
- Third-party APIs and software applications.

Such services may be subject to independent terms, conditions and privacy policies.

The Company is not responsible for independent third-party service failures, outages, modifications or actions beyond its reasonable control.

18. Service Availability and Maintenance

The Company will make reasonable efforts to maintain the availability and functionality of the Platform.

However, uninterrupted access cannot be guaranteed.

Services may be temporarily unavailable due to:

- Scheduled maintenance.
- Server or hosting issues.
- Network interruptions.
- Software updates.
- Security incidents.
- Third-party service failures.
- Events beyond the Company's reasonable control.

The Company may perform maintenance and updates to improve the Platform's performance, security and functionality.

Where reasonably possible, advance notice will be provided for planned maintenance that materially affects access.

19. Data Backup and Technical Limitations

The Company may implement backup and recovery procedures as part of its operational security practices.

However, Users and Institutions are responsible for maintaining their own copies of critical documents and records wherever required for their operations.

The Company does not guarantee that every record can be recovered following every technical failure, cyber incident or event beyond its reasonable control.

Any backup, restoration or data recovery commitments specifically agreed in writing will be governed by the relevant service agreement.

20. Disclaimer of Warranties

The Platform and Services are provided on an "AS IS" and "AS AVAILABLE" basis, subject to applicable law and the specific commitments made in writing by the Company.

The Company does not warrant that:

- The Platform will always be available without interruption.
- All software features will be error-free.
- Every third-party integration will function continuously.
- All data entered by Users will be accurate.
- The Platform will be compatible with every device or operating system.
- All technical issues can be resolved immediately.

The Institution remains responsible for reviewing and verifying information generated or stored through the Platform before relying on it for important administrative, academic or financial decisions.

Nothing in these Terms excludes any warranty or right that cannot legally be excluded under applicable law.

21. Limitation of Liability

To the maximum extent permitted by applicable law, the Company shall not be liable for indirect, incidental, special or consequential losses arising from the use or inability to use the Platform.

Such losses may include:

- Loss of business opportunities.
- Loss of anticipated profits.
- Loss resulting from third-party service interruptions.
- Loss caused by inaccurate information supplied by Users.
- Unauthorised access resulting from compromised User credentials.
- Hardware or network failures beyond the Company's reasonable control.

Subject to applicable law, the Company's aggregate liability arising from a particular claim shall not exceed the subscription fees actually paid by the affected Institution to the Company for the relevant Services during the preceding twelve (12) months.

This limitation shall not apply to liability that cannot legally be excluded or limited under applicable law.

22. Indemnification

The Institution and Users agree, to the extent permitted by applicable law, to indemnify and hold harmless RAFS eDigital Technologies Pvt. Ltd., its directors, employees, officers and representatives against third-party claims, losses and reasonable legal expenses arising from:

1. Their violation of these Terms.
2. Unlawful or unauthorised use of the Platform.
3. Unauthorised disclosure or misuse of personal information.
4. Inaccurate or unlawful content uploaded to the Platform.
5. Infringement of third-party intellectual property rights.
6. Breach of applicable laws or regulations.

This clause does not apply to losses caused by the Company's own breach of law or contractual obligations.

23. Suspension and Termination

The Company may suspend or terminate access to the Platform if:

- The User materially violates these Terms.
- The Institution fails to pay applicable subscription fees.
- Fraudulent or illegal activities are identified.
- The User attempts to compromise Platform security.
- Continued access creates a material security or legal risk.
- The Services are discontinued.

Where reasonably possible, the Company will provide notice and an opportunity to address the violation before termination.

Upon termination:

- The User's access may be disabled.
- Subscription benefits will cease according to the applicable agreement.
- Outstanding payment obligations will remain payable.
- Data handling and retention will be governed by the Privacy Policy and applicable law.

24. Changes to the Terms

The Company may update these Terms from time to time.

Updated Terms will be published on:

https://iems.app

The revised document will mention the latest update date.

Where changes materially affect Users, the Company will make reasonable efforts to provide notice through the Platform, email or other available communication channels.

Continued use of the Platform after the effective date of revised Terms will constitute acceptance where permitted by applicable law.

25. Force Majeure

The Company shall not be responsible for failure or delay in performing its obligations where such failure or delay results from circumstances beyond its reasonable control, including:

- Natural disasters.
- Floods, earthquakes or other emergencies.
- Government restrictions or regulatory actions.
- War, civil unrest or terrorism.
- Internet or telecommunications failures.
- Cyberattacks or widespread infrastructure disruptions.
- Power failures.
- Third-party hosting or service provider outages.

The Company will make reasonable efforts to minimise the impact of such events.

26. Governing Law and Jurisdiction

These Terms shall be governed by and interpreted in accordance with the laws of India.

Subject to applicable dispute resolution requirements, the competent courts in Kolkata, West Bengal, India shall have jurisdiction over disputes arising from these Terms.

27. Dispute Resolution

If any dispute arises in connection with the Platform or these Terms, the parties shall first attempt to resolve it through good-faith discussions.

Users may submit their complaints or concerns to the Company using the contact information provided below.

If the dispute cannot be resolved amicably, either party may pursue remedies available under applicable Indian law before a competent court or tribunal.

Nothing in this clause restricts any statutory right or remedy available to a User.

28. Severability

If any provision of these Terms is held to be invalid, unlawful or unenforceable, the remaining provisions shall continue to remain valid and enforceable to the extent permitted by law.

29. Waiver

Failure by the Company to enforce any provision of these Terms shall not constitute a waiver of its rights to enforce that provision or any other provision in the future.

30. Entire Agreement

These Terms, together with the Privacy Policy, applicable subscription agreements, quotations and other expressly incorporated service-specific agreements, constitute the agreement governing the use of IEMS.

Where a separately signed agreement expressly overrides a provision of these Terms, the relevant provision of that signed agreement shall prevail for the specific subject matter.

31. Contact Information

For questions, support requests, complaints or clarification regarding these Terms and Conditions, please contact:

Company Name: RAFS eDigital Technologies Pvt. Ltd.

Brand Name: IEMS – Indian Education Management System

Email Address: iems.edtech@gmail.com

Mobile Number: +91 7001007044

Website: https://iems.app

Location: Kolkata, West Bengal, India.

© 2026 RAFS eDigital Technologies Pvt. Ltd. All Rights Reserved.

IEMS – Empowering Educational Institutions Through Digital Technology.`,
  },
}

const importantTextPattern = /^(?:If you do not agree with these Terms|Students under 18 years of age|The Company reserves the right to suspend or restrict|The Institution is responsible for managing|The Institution is responsible for:|We do not sell users' personal information|Biometric information will only be processed|Required parental or guardian consent|Users are responsible for maintaining|Subscription fees are generally non-refundable|The Company does not claim ownership|The Company does not guarantee uninterrupted|Users must not:|The Company may suspend or restrict access|The Platform and Services are provided|To the maximum extent permitted by applicable law|Subject to applicable law, the Company's aggregate liability|Subject to applicable laws, users may have the right|Withdrawal of consent will not affect|Where required by applicable law|These Terms shall be governed|Any disputes arising in connection with this Privacy Policy)/i

function findSectionHeadings(lines: string[]) {
  const headingIndexes = new Set<number>()
  let nextHeadingNumber = 1

  lines.forEach((line, index) => {
    const match = line.match(/^(\d{1,2})\. /)
    const followsBlankLine = index === 0 || !lines[index - 1].trim()
    const endsWithSentencePunctuation = /[.!?]$/.test(line.trim())

    if (match && Number(match[1]) === nextHeadingNumber && followsBlankLine && !endsWithSentencePunctuation) {
      headingIndexes.add(index)
      nextHeadingNumber += 1
    }
  })

  return headingIndexes
}

function renderLegalLine(line: string, index: number, lineCount: number, sectionHeadings: Set<number>) {
  if (!line) {
    return (
      <span className="legal-document-gap" aria-hidden="true" key={index}>
        {index < lineCount - 1 ? '\n' : ''}
      </span>
    )
  }

  const isTitle = line === 'PRIVACY POLICYF' || line === 'TERMS AND CONDITIONS' || line === 'REFUND & CANCELLATION POLICY'
  const isSectionHeading = sectionHeadings.has(index)
  const isSubheading = /^[A-G]\. /.test(line)
  const isImportant = importantTextPattern.test(line)
  const className = [
    'legal-document-line',
    isTitle || isSectionHeading || isSubheading ? 'legal-document-heading' : '',
    isTitle ? 'legal-document-title' : '',
    isSectionHeading ? 'legal-document-section-heading' : '',
    isSubheading ? 'legal-document-subheading' : '',
    isImportant ? 'legal-document-highlight' : '',
  ].filter(Boolean).join(' ')

  return (
    <span className={className} key={index}>
      {line}
      {index < lineCount - 1 ? '\n' : ''}
    </span>
  )
}

function renderLegalDocument(body: string, asCards = false) {
  const lines = body.split('\n')
  const sectionHeadings = findSectionHeadings(lines)
  if (!asCards) {
    return lines.map((line, index) => renderLegalLine(line, index, lines.length, sectionHeadings))
  }

  const introduction: { line: string; index: number }[] = []
  const sections: { heading: string; index: number; lines: { line: string; index: number }[] }[] = []
  let currentSection: (typeof sections)[number] | undefined

  lines.forEach((line, index) => {
    if (sectionHeadings.has(index)) {
      currentSection = { heading: line, index, lines: [] }
      sections.push(currentSection)
    } else if (currentSection) {
      currentSection.lines.push({ line, index })
    } else {
      introduction.push({ line, index })
    }
  })

  return (
    <>
      <section className="legal-document-intro">
        {introduction.map(({ line, index }) => renderLegalLine(line, index, lines.length, sectionHeadings))}
      </section>
      {sections.map(({ heading, index, lines: sectionLines }) => (
        <section className="legal-section-card" key={index}>
          <h2 className="legal-document-heading legal-document-section-heading">
            {heading}
            {index < lines.length - 1 ? '\n' : ''}
          </h2>
          {sectionLines.map(({ line, index: lineIndex }) => renderLegalLine(line, lineIndex, lines.length, sectionHeadings))}
        </section>
      ))}
    </>
  )
}

function LegalPage({ documentType }: LegalPageProps) {
  const content = documentContent[documentType]
  const isStructuredDocument = documentType !== 'privacy'

  useEffect(() => {
    document.title = `${content.title} | IEMS`
    document.querySelector('meta[name="description"]')?.setAttribute('content', content.description)
  }, [content])

  return (
    <div className={`standalone-page legal-page${isStructuredDocument ? ' legal-page-structured' : ''}`}>
      <BlogHeader activePage="legal" />
      <main>
        <section className="inner-page-hero legal-page-hero">
          <div className="container inner-page-hero-copy">
            <span className="section-kicker">IEMS · LEGAL</span>
            <h1>{content.title}</h1>
            <p>{content.description}</p>
          </div>
        </section>
        <div className="container legal-layout">
          <aside className="legal-aside">
            <span className="legal-aside-icon">{documentType === 'privacy' ? <ShieldCheck size={20} /> : <FileText size={20} />}</span>
            <b>{content.title}</b>
            <p>IEMS – Indian Education Management System</p>
            <span className="legal-updated">{content.date}</span>
            <a href="/contact">Questions? Contact us →</a>
          </aside>
          <article className="legal-content">
            <div className="legal-document">{renderLegalDocument(content.body, isStructuredDocument)}</div>
            <a className="legal-back-link" href="/"><ArrowLeft size={14} /> Back to IEMS</a>
          </article>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default LegalPage
