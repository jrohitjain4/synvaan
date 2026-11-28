import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow" style={{ padding: '60px 0' }}>
        <div className="HomePageNew_shell__Q9l3Q">
          <p style={{ marginBottom: 20 }}>
            <Link to="/" className="HomePageNew_textLink__gYaLv">← Back to Home</Link>
          </p>

          <h2 style={{ fontSize: 36, fontWeight: 700, color: '#1f1b24', marginBottom: 24 }}>Our Privacy Policy</h2>

          <div style={{ fontSize: 15, color: '#4b4550', lineHeight: 1.8 }}>
            <h3 style={{ fontSize: 22, fontWeight: 700, color: '#1f1b24', marginTop: 32, marginBottom: 12 }}>Use of Your Personal Data</h3>
            <p>The Company may use Personal Data for the following purposes: To provide and maintain our Service, including to monitor the usage of our Service.</p>

            <h4 style={{ fontSize: 18, fontWeight: 700, color: '#1f1b24', marginTop: 24, marginBottom: 8 }}>Purposes for Processing Personal Data</h4>
            <ul style={{ paddingLeft: 20, marginBottom: 16, listStyle: 'disc' }}>
              <li style={{ marginBottom: 8 }}><strong>To manage Your Account:</strong> To manage Your registration as a user of the Service.</li>
              <li style={{ marginBottom: 8 }}><strong>For the performance of a contract:</strong> The development, compliance and undertaking of the purchase contract for products, items or services.</li>
              <li style={{ marginBottom: 8 }}><strong>To contact You:</strong> By email, telephone calls, SMS, or other equivalent forms of electronic communication.</li>
              <li style={{ marginBottom: 8 }}><strong>To manage Your requests:</strong> To attend and manage Your requests to Us.</li>
              <li style={{ marginBottom: 8 }}><strong>For business transfers:</strong> We may use Your Personal Data to evaluate or conduct a merger, divestiture, restructuring, reorganization, dissolution, or other sale or transfer.</li>
              <li style={{ marginBottom: 8 }}><strong>For other purposes:</strong> Such as data analysis, identifying usage trends, determining the effectiveness of our promotional campaigns.</li>
            </ul>

            <h4 style={{ fontSize: 18, fontWeight: 700, color: '#1f1b24', marginTop: 24, marginBottom: 8 }}>Sharing of Personal Data</h4>
            <ul style={{ paddingLeft: 20, marginBottom: 16, listStyle: 'disc' }}>
              <li style={{ marginBottom: 8 }}><strong>With Service Providers:</strong> We may share Your Personal Data with Service Providers to monitor and analyze the use of our Service.</li>
              <li style={{ marginBottom: 8 }}><strong>For business transfers:</strong> We may share or transfer Your Personal Data during negotiations of any merger, sale of Company assets.</li>
              <li style={{ marginBottom: 8 }}><strong>With Affiliates:</strong> We may share Your Personal Data with Our affiliates.</li>
              <li style={{ marginBottom: 8 }}><strong>With business partners:</strong> To offer You certain products, services or promotions.</li>
              <li style={{ marginBottom: 8 }}><strong>With Your consent:</strong> We may disclose Your Personal Data for any other purpose with Your consent.</li>
            </ul>

            <h4 style={{ fontSize: 18, fontWeight: 700, color: '#1f1b24', marginTop: 24, marginBottom: 8 }}>Retention of Your Personal Data</h4>
            <p>The Company will retain Your Personal Data only for as long as is necessary for the purposes set out in this Privacy Policy. We will retain and use Your Personal Data to the extent necessary to comply with our legal obligations, resolve disputes, and enforce our legal agreements and policies.</p>

            <h4 style={{ fontSize: 18, fontWeight: 700, color: '#1f1b24', marginTop: 24, marginBottom: 8 }}>Retention Periods</h4>
            <ul style={{ paddingLeft: 20, marginBottom: 16, listStyle: 'disc' }}>
              <li style={{ marginBottom: 8 }}><strong>User Accounts:</strong> Retained for the duration of your account relationship plus up to 24 months after account closure.</li>
              <li style={{ marginBottom: 8 }}><strong>Support tickets:</strong> Up to 24 months from the date of ticket closure.</li>
              <li style={{ marginBottom: 8 }}><strong>Chat transcripts:</strong> Up to 24 months for quality assurance purposes.</li>
              <li style={{ marginBottom: 8 }}><strong>Usage statistics:</strong> Up to 24 months for service improvements.</li>
              <li style={{ marginBottom: 8 }}><strong>Server logs:</strong> Up to 24 months for security monitoring.</li>
            </ul>

            <h4 style={{ fontSize: 18, fontWeight: 700, color: '#1f1b24', marginTop: 24, marginBottom: 8 }}>Transfer of Your Personal Data</h4>
            <p>Your information, including Personal Data, is processed at the Company&apos;s operating offices and in any other places where the parties involved in the processing are located. Where required by applicable law, We will ensure that international transfers of Your Personal Data are subject to appropriate safeguards.</p>

            <h4 style={{ fontSize: 18, fontWeight: 700, color: '#1f1b24', marginTop: 24, marginBottom: 8 }}>Delete Your Personal Data</h4>
            <p>You have the right to delete or request that We assist in deleting the Personal Data that We have collected about You. Our Service may give You the ability to delete certain information from within the Service. You may also contact Us to request access to, correct, or delete any Personal Data.</p>

            <div style={{ marginTop: 40, padding: '20px 24px', background: '#fdf2f7', borderRadius: 12 }}>
              <p style={{ fontSize: 14 }}>
                For any privacy-related inquiries, please contact us at{' '}
                <a href="mailto:contact@synvaan.com" style={{ color: '#af1469', fontWeight: 600 }}>contact@synvaan.com</a>
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
