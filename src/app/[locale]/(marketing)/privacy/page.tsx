import type { Locale } from '@/i18n/routing';
import { notFound } from 'next/navigation';
import { locales } from '@/i18n/routing';

const sections = [
  {
    titleEn: 'Data handling',
    titleVi: 'Xử lý dữ liệu',
    bodyEn:
      'We encrypt customer and advisor data at rest and in transit. Access is limited by least privilege and audited regularly.',
    bodyVi:
      'Chúng tôi mã hóa dữ liệu khách hàng và tư vấn viên khi lưu trữ và truyền tải. Quyền truy cập được phân quyền tối thiểu và kiểm toán định kỳ.'
  },
  {
    titleEn: 'Third-party services',
    titleVi: 'Dịch vụ bên thứ ba',
    bodyEn:
      'Integrations with carriers and marketing platforms inherit their respective security standards. We sign DPAs on request.',
    bodyVi:
      'Các tích hợp với hãng bảo hiểm và nền tảng marketing tuân thủ tiêu chuẩn bảo mật tương ứng. Chúng tôi ký thỏa thuận xử lý dữ liệu khi được yêu cầu.'
  }
];

export default function PrivacyPage({ params }: { params: { locale: Locale } }) {
  const { locale } = params;

  if (!locales.includes(locale)) {
    notFound();
  }

  return (
    <div className="prose prose-slate mx-auto max-w-3xl px-4 py-24 dark:prose-invert">
      <h1>{locale === 'vi' ? 'Chính sách bảo mật' : 'Privacy Policy'}</h1>
      <p>
        {locale === 'vi'
          ? 'SevenX CRM tôn trọng quyền riêng tư và bảo vệ dữ liệu của mọi khách hàng, tư vấn viên và đối tác.'
          : 'SevenX CRM respects the privacy and protects the data of every customer, advisor, and partner.'}
      </p>
      {sections.map((section) => (
        <section key={section.titleEn}>
          <h2>{locale === 'vi' ? section.titleVi : section.titleEn}</h2>
          <p>{locale === 'vi' ? section.bodyVi : section.bodyEn}</p>
        </section>
      ))}
    </div>
  );
}
