import type { Locale } from '@/i18n/routing';
import { locales } from '@/i18n/routing';
import { notFound } from 'next/navigation';

const clauses = [
  {
    titleEn: 'Subscription',
    titleVi: 'Đăng ký sử dụng',
    bodyEn: 'Contracts renew annually and include onboarding, data migration, and success planning.',
    bodyVi: 'Hợp đồng gia hạn hằng năm và bao gồm onboarding, chuyển dữ liệu và kế hoạch thành công.'
  },
  {
    titleEn: 'Acceptable use',
    titleVi: 'Chính sách sử dụng',
    bodyEn: 'Users agree not to upload PHI or financial account numbers without written consent.',
    bodyVi: 'Người dùng cam kết không tải lên dữ liệu y tế hay tài khoản tài chính khi chưa có chấp thuận bằng văn bản.'
  }
];

export default function TermsPage({ params }: { params: { locale: Locale } }) {
  const { locale } = params;

  if (!locales.includes(locale)) {
    notFound();
  }

  return (
    <div className="prose prose-slate mx-auto max-w-3xl px-4 py-24 dark:prose-invert">
      <h1>{locale === 'vi' ? 'Điều khoản dịch vụ' : 'Terms of Service'}</h1>
      <p>
        {locale === 'vi'
          ? 'Bằng việc sử dụng SevenX CRM, bạn đồng ý tuân thủ các điều khoản dưới đây.'
          : 'By using SevenX CRM you agree to comply with the terms outlined below.'}
      </p>
      {clauses.map((clause) => (
        <section key={clause.titleEn}>
          <h2>{locale === 'vi' ? clause.titleVi : clause.titleEn}</h2>
          <p>{locale === 'vi' ? clause.bodyVi : clause.bodyEn}</p>
        </section>
      ))}
    </div>
  );
}
