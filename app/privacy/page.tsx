import type { Metadata } from "next";
import Link from "next/link";
import { SITE, absUrl } from "@/lib/site";
import Breadcrumb, { breadcrumbJsonLd } from "@/components/Breadcrumb";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "개인정보처리방침",
  description:
    "공공맵이 수집하는 정보의 항목과 목적, 보유 기간, 쿠키와 구글 애드센스 광고의 사용 방식, 이용자의 권리와 문의처를 안내합니다.",
  alternates: { canonical: "/privacy" },
};

const SECTIONS = [
  { id: "p1", title: "1. 총칙" },
  { id: "p2", title: "2. 수집하는 정보와 수집 방법" },
  { id: "p3", title: "3. 이용 목적" },
  { id: "p4", title: "4. 보유 기간과 파기" },
  { id: "p5", title: "5. 쿠키와 구글 애드센스 광고" },
  { id: "p6", title: "6. 처리 위탁과 제3자 제공" },
  { id: "p7", title: "7. 이용자의 권리" },
  { id: "p8", title: "8. 아동의 개인정보" },
  { id: "p9", title: "9. 안전성 확보 조치" },
  { id: "p10", title: "10. 문의처" },
  { id: "p11", title: "11. 고지 의무와 시행일" },
];

export default function PrivacyPage() {
  return (
    <div className="wrap py-6 sm:py-8">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "홈", href: "/" },
          { name: "개인정보처리방침", href: "/privacy" },
        ])}
      />

      <Breadcrumb items={[{ name: "홈", href: "/" }, { name: "개인정보처리방침" }]} />

      <article className="mt-4 max-w-3xl">
        <h1 className="text-[26px] font-extrabold leading-tight tracking-tight text-ink-900 sm:text-[32px]">
          개인정보처리방침
        </h1>
        <p className="mt-2 text-[13px] text-ink-500">시행일 {SITE.updated.replace(/-/g, ".")}</p>
        <p className="mt-3 text-[15px] leading-[1.85] text-ink-700">
          {SITE.name}({SITE.domain}, 이하 “사이트”)는 이용자의 개인정보를 소중히 다루며, 「개인정보 보호법」 등
          관련 법령을 지키기 위해 다음과 같이 개인정보처리방침을 정해 공개합니다. 사이트는 회원가입과 로그인 기능이
          없고, 이름·주소·전화번호 같은 정보를 필수로 받지 않습니다.
        </p>

        <nav aria-label="목차" className="mt-5 rounded-xl border border-ink-200 bg-white p-4">
          <p className="text-[12.5px] font-extrabold text-ink-800">목차</p>
          <ol className="mt-2 grid gap-1 text-[12.5px] text-ink-600 sm:grid-cols-2">
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="hover:text-brand-700">
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="prose-ko mt-2">
          <h2 id="p1" className="scroll-mt-24">
            1. 총칙
          </h2>
          <p>
            이 방침은 사이트가 어떤 정보를 어떤 목적으로 다루고, 얼마 동안 보관하며, 이용자가 어떤 권리를 행사할 수
            있는지 설명합니다. 사이트는 정보를 제공하는 사이트로서 이용자의 개인정보를 최소한으로만 처리합니다.
          </p>

          <h2 id="p2" className="scroll-mt-24">
            2. 수집하는 정보와 수집 방법
          </h2>
          <p>
            사이트는 회원가입 절차가 없어 이름, 주민등록번호, 휴대전화번호, 주소를 수집하지 않습니다. 다만 서비스
            이용 과정에서 다음 정보가 자동으로 생성되어 수집될 수 있습니다.
          </p>
          <ul>
            <li>접속 기록: 접속 IP, 접속 일시, 방문 페이지, 브라우저·기기 정보, 유입 경로</li>
            <li>쿠키 및 이와 유사한 기술로 생성되는 식별자(아래 5항 참조)</li>
            <li>이용자가 문의·제보를 위해 이메일을 보낸 경우: 보낸 사람의 이메일 주소, 작성 내용, 첨부 파일</li>
          </ul>
          <p>
            문의·제보는 이용자가 자발적으로 보낼 때만 수집되며, 보내지 않으면 수집되지 않습니다. 사이트는 개인정보를
            입력받는 별도 양식을 운영하지 않습니다.
          </p>

          <h2 id="p3" className="scroll-mt-24">
            3. 이용 목적
          </h2>
          <ul>
            <li>서비스 제공과 화면 표시, 접속 오류 확인 등 기본적인 운영</li>
            <li>이용 현황 파악을 통한 콘텐츠 개선(어떤 페이지가 많이 읽히는지 등)</li>
            <li>광고 게재와 광고 성과 측정(구글 애드센스)</li>
            <li>문의·제보에 대한 확인과 회신</li>
          </ul>
          <p>위 목적 이외의 용도로 정보를 이용하지 않으며, 목적이 바뀌면 사전에 안내하고 동의를 받습니다.</p>

          <h2 id="p4" className="scroll-mt-24">
            4. 보유 기간과 파기
          </h2>
          <ul>
            <li>문의·제보 이메일: 처리 완료 후 1년간 보관한 뒤 파기합니다. 이용자가 삭제를 요청하면 즉시 파기합니다.</li>
            <li>접속 기록과 쿠키: 수집 목적을 달성하면 지체 없이 파기합니다. 다만 호스팅 사업자의 보안·장애 대응
              목적 로그는 해당 사업자의 정책에 따라 일정 기간 보관될 수 있습니다.</li>
          </ul>
          <p>
            파기는 전자적 파일의 경우 복구할 수 없는 방법으로 삭제하는 것을 원칙으로 합니다.
          </p>

          <h2 id="p5" className="scroll-mt-24">
            5. 쿠키와 구글 애드센스 광고
          </h2>
          <p>
            사이트는 페이지에 구글 애드센스(Google AdSense) 광고를 게재할 수 있습니다. 구글을 포함한 제3자 광고
            사업자는 이용자의 이전 방문 기록을 바탕으로 광고를 표시하기 위해 쿠키를 사용합니다.
          </p>
          <ul>
            <li>
              구글은 광고 쿠키(DoubleClick DART 쿠키 등)를 사용해 사이트와 다른 사이트 방문 기록에 기반한 광고를
              게재할 수 있습니다.
            </li>
            <li>
              이용자는{" "}
              <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">
                구글 광고 설정
              </a>
              에서 맞춤 광고를 사용하지 않도록 설정할 수 있습니다. 이 경우에도 광고는 표시되지만 이용자의 관심사와
              무관한 광고가 나옵니다.
            </li>
            <li>
              제3자 광고 사업자의 쿠키 사용을 한 번에 거부하려면{" "}
              <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">
                aboutads.info
              </a>
              에서 설정할 수 있습니다.
            </li>
            <li>브라우저 설정에서 쿠키 저장을 거부할 수 있으며, 이 경우에도 정보 열람에는 제한이 없습니다.</li>
          </ul>
          <p>
            구글의 광고 관련 데이터 처리 방식은{" "}
            <a href="https://policies.google.com/technologies/ads?hl=ko" target="_blank" rel="noopener noreferrer">
              구글 광고 정책 안내
            </a>
            에서 확인할 수 있습니다.
          </p>

          <h2 id="p6" className="scroll-mt-24">
            6. 처리 위탁과 제3자 제공
          </h2>
          <p>
            사이트는 원활한 서비스 제공을 위해 아래 사업자의 서비스를 이용하며, 이 과정에서 접속 정보가 해당 사업자의
            서버를 거칠 수 있습니다. 이는 개인정보를 판매하거나 제공하는 것과 다릅니다.
          </p>
          <ul>
            <li>호스팅: Vercel Inc. — 웹사이트 제공과 접속 로그 처리</li>
            <li>광고: Google LLC — 애드센스 광고 게재와 성과 측정</li>
            <li>메일: Google LLC(Gmail) — 문의·제보 메일 수신</li>
          </ul>
          <p>
            법령에 따라 수사기관이 요청하는 경우 등 법이 정한 절차에 따르는 경우를 제외하고, 이용자의 동의 없이
            개인정보를 제3자에게 제공하지 않습니다.
          </p>

          <h2 id="p7" className="scroll-mt-24">
            7. 이용자의 권리
          </h2>
          <p>
            이용자는 언제든지 자신에 관한 정보의 열람, 정정, 삭제, 처리 정지를 요청할 수 있습니다. 사이트가 보관하는
            정보는 대부분 이용자가 보낸 이메일에 한정되므로, 요청은 아래 문의처로 보내 주시면 됩니다. 요청을 받으면
            본인 확인 후 지체 없이 처리하고 결과를 알려 드립니다.
          </p>

          <h2 id="p8" className="scroll-mt-24">
            8. 아동의 개인정보
          </h2>
          <p>
            사이트는 만 14세 미만 아동을 대상으로 회원가입이나 정보 입력을 요구하지 않습니다. 보호자가 아동의 진료
            정보를 문의하는 과정에서 아동의 나이나 증상을 언급할 수 있지만, 이는 회신 목적에만 사용하고 처리 후
            파기합니다.
          </p>

          <h2 id="p9" className="scroll-mt-24">
            9. 안전성 확보 조치
          </h2>
          <ul>
            <li>사이트 전체를 HTTPS로 제공해 전송 구간을 암호화합니다.</li>
            <li>이용자가 로그인하는 관리자 화면을 운영하지 않아, 이용자의 계정 정보를 보관하지 않습니다.</li>
            <li>사이트를 배포·수정할 수 있는 권한은 운영자 계정으로 제한하고, 호스팅 사업자의 접근 제어 기능을 사용합니다.</li>
            <li>개인정보가 포함된 파일을 별도로 저장하거나 판매 목적으로 이용하지 않습니다.</li>
          </ul>

          <h2 id="p10" className="scroll-mt-24">
            10. 문의처
          </h2>
          <p>
            개인정보 처리에 관한 문의, 열람·삭제 요청, 불만 처리는 아래로 연락해 주세요.
          </p>
          <ul>
            <li>개인정보 보호책임자: {SITE.name} 운영자</li>
            <li>
              이메일: <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>
            </li>
          </ul>
          <p>
            개인정보 침해에 관한 상담이 필요하면 개인정보침해신고센터(국번 없이 118), 개인정보 분쟁조정위원회(1833-6972)
            에 문의할 수 있습니다.
          </p>

          <h2 id="p11" className="scroll-mt-24">
            11. 고지 의무와 시행일
          </h2>
          <p>
            이 방침의 내용이 추가·삭제·수정될 때에는 시행 7일 전부터 사이트에 공지합니다. 다만 이용자에게 불리한
            중요한 변경은 30일 전에 알립니다.
          </p>
          <ul>
            <li>공고일: 2026년 11월 30일</li>
            <li>시행일: 2026년 11월 30일</li>
          </ul>
        </div>

        <div className="mt-8 flex flex-col gap-2 sm:flex-row">
          <Link href="/contact" className="btn btn-ghost">
            문의 안내
          </Link>
          <Link href="/about" className="btn btn-ghost">
            서비스 소개
          </Link>
        </div>
      </article>
    </div>
  );
}
