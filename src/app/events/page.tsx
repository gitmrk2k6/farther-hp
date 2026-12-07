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
                    href={assetPath("/images/concert-kamigori-2027.jpg")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full max-w-md group"
                    aria-label="コンサートチラシを拡大表示"
                  >
                    <Image
                      src={assetPath("/images/concert-kamigori-2027.jpg")}
                      alt="小西達也・リピート山中『二人会』フォークコンサート チラシ"
                      width={1080}
                      height={1515}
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
                    小西達也・リピート山中
                  </h4>
                  <p className="font-serif text-lg md:text-xl font-bold text-primary mb-6">
                    『二人会』フォークコンサート
                  </p>

                  {/* 日時・料金 */}
                  <dl className="space-y-4 text-sm md:text-base">
                    <div className="flex gap-3">
                      <dt className="w-16 flex-shrink-0 font-bold text-muted">日程</dt>
                      <dd className="font-bold">2027年3月14日（日）</dd>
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
                        前売券 <span className="font-bold">2,000円</span>
                        <span className="mx-2 text-muted">/</span>
                        当日券 <span className="font-bold">2,500円</span>
                      </dd>
                    </div>
                    <div className="flex gap-3">
                      <dt className="w-16 flex-shrink-0 font-bold text-muted">会場</dt>
                      <dd>
                        上郡町生涯学習センター 大ホール
                        <span className="block text-foreground/60 mt-0.5">
                          兵庫県赤穂郡上郡町上郡459-1
                        </span>
                      </dd>
                    </div>
                    <div className="flex gap-3">
                      <dt className="w-16 flex-shrink-0 font-bold text-muted">主催</dt>
                      <dd>
                        上郡この本だいすきの会
                        <span className="block text-xs text-foreground/50 mt-1">
                          後援：上郡町教育委員会／上郡ライオンズクラブ／上郡・佐用ロータリークラブ
                        </span>
                      </dd>
                    </div>
                  </dl>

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
                      <a
                        href="tel:079-235-6185"
                        className="flex flex-col items-center justify-center border border-primary/30 rounded-full py-2.5 hover:bg-primary/5 transition-colors"
                      >
                        <span className="font-bold text-sm">079-235-6185</span>
                        <span className="text-xs text-foreground/50">小西（電話・FAX）</span>
                      </a>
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
