"use client";

import Image from "next/image";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";
import SectionTitle from "@/components/SectionTitle";
import { assetPath } from "@/lib/path";

export default function EventsPage() {
  return (
    <div className="pt-24 pb-20">
      {/* Hero */}
      <section className="py-14 px-4 bg-section-alt">
        <div className="max-w-4xl mx-auto text-center">
          <SectionTitle
            title="コンサート情報"
            subtitle={
              <>
                このページに記載される講演会、コンサートは
                <br className="hidden sm:inline" />
                基本的にどなたにでも参加して頂けるものに限っています。
                <br />
                地域限定の場合はその都度お知らせいたします。
              </>
            }
          />
          <FadeIn>
            <div className="mt-8 rounded-2xl overflow-hidden relative aspect-[16/7] max-w-3xl mx-auto">
              <Image
                src={assetPath("/images/concert-golden-curtain.jpg")}
                alt="コンサートの様子"
                fill
                className="object-cover"
              />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Upcoming Concerts */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h3 className="font-serif text-2xl font-bold mb-10 text-center">
            今後のコンサート
          </h3>

          <FadeIn>
            <div className="bg-card-bg rounded-3xl shadow-md overflow-hidden">
              <div className="grid md:grid-cols-2">
                {/* チラシ */}
                <div className="bg-section-alt p-4 sm:p-6 md:p-8 flex items-center justify-center">
                  <a
                    href={assetPath("/images/concert-nishiwaki-2026.jpg")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full max-w-md group"
                    aria-label="コンサートチラシを拡大表示"
                  >
                    <Image
                      src={assetPath("/images/concert-nishiwaki-2026.jpg")}
                      alt="小西達也コンサート 2026 in 西脇 Apika チラシ"
                      width={920}
                      height={1301}
                      className="w-full h-auto rounded-2xl shadow-sm ring-1 ring-black/5 transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </a>
                </div>

                {/* 詳細 */}
                <div className="p-6 sm:p-8 md:p-10 flex flex-col">
                  <span className="self-start inline-block text-xs font-bold tracking-wider text-primary bg-primary/10 rounded-full px-3 py-1 mb-4">
                    CONCERT
                  </span>

                  <h4 className="font-serif text-2xl md:text-3xl font-bold leading-snug mb-1">
                    小西達也コンサート
                  </h4>
                  <p className="font-serif text-lg md:text-xl font-bold text-primary mb-6">
                    2026 in 西脇 Apika
                  </p>

                  {/* 日時・料金 */}
                  <dl className="space-y-4 text-sm md:text-base">
                    <div className="flex gap-3">
                      <dt className="w-16 flex-shrink-0 font-bold text-muted">日程</dt>
                      <dd className="font-bold">2026年10月4日（日）</dd>
                    </div>
                    <div className="flex gap-3">
                      <dt className="w-16 flex-shrink-0 font-bold text-muted">時間</dt>
                      <dd>
                        開場 <span className="font-bold">13:30</span>
                        <span className="mx-2 text-muted">/</span>
                        開演 <span className="font-bold">14:00</span>
                      </dd>
                    </div>
                    <div className="flex gap-3">
                      <dt className="w-16 flex-shrink-0 font-bold text-muted">料金</dt>
                      <dd>
                        一般 <span className="font-bold">2,000円</span>
                        <span className="mx-2 text-muted">/</span>
                        中学生以下 <span className="font-bold">1,000円</span>
                        <span className="block text-xs text-foreground/50 mt-1">
                          当日精算・全席自由席
                        </span>
                      </dd>
                    </div>
                    <div className="flex gap-3">
                      <dt className="w-16 flex-shrink-0 font-bold text-muted">会場</dt>
                      <dd>
                        西脇市立音楽ホール「アピカホール」
                        <span className="block text-foreground/60 mt-0.5">
                          兵庫県西脇市西脇991
                        </span>
                        <a
                          href="tel:0795-23-9000"
                          className="block text-foreground/60 mt-0.5 hover:text-primary transition-colors"
                        >
                          電話 (0795) 23-9000
                        </a>
                      </dd>
                    </div>
                  </dl>

                  {/* 注意事項 */}
                  <p className="mt-6 text-sm leading-relaxed text-foreground/70 bg-section-alt rounded-xl p-4">
                    座席数が少ないため、座席分のチケットを配布いたします。
                    <br />
                    チケットをお持ちの方から入場していただきますので、
                    <br className="hidden sm:inline" />
                    なるべく事前にお申し込みください。
                    <br />
                    料金は当日、受付にて精算していただきます。
                  </p>

                  {/* 問い合わせ・申込 */}
                  <div className="mt-6">
                    <p className="font-bold text-sm mb-3">
                      お問い合わせ・お申し込み
                    </p>
                    <p className="text-xs text-foreground/50 mb-3">
                      以下のいずれかからお願いいたします。
                    </p>
                    <div className="space-y-2">
                      <Link
                        href="/contact"
                        className="flex items-center justify-center gap-2 w-full bg-primary text-white font-bold rounded-full py-3 hover:bg-accent transition-colors"
                      >
                        HPのお問い合わせフォームから申し込む
                      </Link>
                      <div className="grid sm:grid-cols-2 gap-2">
                        <a
                          href="tel:090-7884-1024"
                          className="flex flex-col items-center justify-center border border-primary/30 rounded-full py-2.5 hover:bg-primary/5 transition-colors"
                        >
                          <span className="font-bold text-sm">090-7884-1024</span>
                          <span className="text-xs text-foreground/50">武部</span>
                        </a>
                        <a
                          href="tel:079-235-6185"
                          className="flex flex-col items-center justify-center border border-primary/30 rounded-full py-2.5 hover:bg-primary/5 transition-colors"
                        >
                          <span className="font-bold text-sm">079-235-6185</span>
                          <span className="text-xs text-foreground/50">小西・FAX可</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
