'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight, Waves, Sprout, Users, MapPin, Globe2 } from 'lucide-react';
import { SectionHeading } from '@/components/section-heading';
import { FeatureCard } from '@/components/feature-card';
import { useLanguage } from '@/context/language-context';

const pillarsData = {
  en: [
    { icon: Sprout, title: 'Cultural heritage', text: 'Living practices, memory, and intergenerational knowledge.' },
    { icon: Waves, title: 'Ocean sustainability', text: 'Coastal livelihoods shaped by changing seas and seasons.' },
    { icon: Users, title: 'Community voices', text: 'People and knowledge holders at the center of the story.' },
    { icon: Globe2, title: 'Digital preservation', text: 'Technology that helps knowledge travel across generations.' },
  ],
  id: [
    { icon: Sprout, title: 'Warisan budaya', text: 'Praktik hidup, ingatan, dan pengetahuan lintas generasi.' },
    { icon: Waves, title: 'Keberlanjutan laut', text: 'Penghidupan pesisir yang dibentuk oleh laut dan perubahan musim.' },
    { icon: Users, title: 'Suara komunitas', text: 'Masyarakat dan penjaga pengetahuan sebagai pusat cerita.' },
    { icon: Globe2, title: 'Pelestarian digital', text: 'Teknologi yang membantu pengetahuan menjangkau generasi mendatang.' },
  ],
};

export default function HomePage() {
  const { lang } = useLanguage();
  const isId = lang === 'id';
  const pillars = pillarsData[lang];

  return (
    <>
      <section className='hero-surface relative isolate overflow-hidden text-white'>
        <div className='absolute inset-0 -z-10 opacity-40 wave-line' />
        <div className='container-wide grid min-h-[650px] items-center gap-12 py-20 lg:grid-cols-[1fr_1.05fr]'>
          <div className='max-w-2xl'>
            <p className='eyebrow text-seafoam'>{isId ? 'Bali, Indonesia · Warisan pesisir yang hidup' : 'Bali, Indonesia · Living coastal heritage'}</p>
            <h1 className='display mt-7 text-6xl sm:text-7xl lg:text-[84px]'>
              {isId ? (
                <>
                  Setiap Butir
                  <br />
                  <span className='text-sand'>Menyimpan Cerita.</span>
                </>
              ) : (
                <>
                  Every Grain
                  <br />
                  <span className='text-sand'>Has A Story.</span>
                </>
              )}
            </h1>
            <p className='mt-8 max-w-xl text-xl leading-8 text-white/90'>
              {isId ? (
                <>
                  Dunia memproduksi jutaan ton garam setiap tahun. <strong className='font-semibold text-white'>Uyah-Uku menjaga manusia, pengetahuan, dan budaya pesisir di baliknya.</strong>
                </>
              ) : (
                <>
                  The world produces millions of tons of salt every year. <strong className='font-semibold text-white'>Uyah-Uku preserves the people, knowledge, and coastal culture behind it.</strong>
                </>
              )}
            </p>
            <p className='mt-5 max-w-lg text-sm leading-7 text-white/65'>
              {isId
                ? 'Komunitas pembuat garam tradisional di Bali mewarisi pengetahuan turun-temurun yang dibentuk oleh laut. Kami mendokumentasikan dan merawat kisah-kisah hidup ini untuk generasi mendatang.'
                : 'Traditional salt-making communities in Bali carry generations of knowledge shaped by the sea. We document and preserve these living stories for future generations.'}
            </p>
            <div className='mt-9 flex flex-wrap gap-3'>
              <Link href='/stories' className='inline-flex items-center gap-3 rounded-full bg-sand px-6 py-3 text-sm font-bold text-ocean-950 transition hover:bg-white'>
                {isId ? 'Jelajahi Kisah' : 'Explore Stories'} <ArrowRight size={17} />
              </Link>
              <Link href='/salt-makers' className='inline-flex items-center gap-3 rounded-full border border-white/50 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10'>
                {isId ? 'Kenali Perajin Garam' : 'Meet The Salt Makers'} <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>

          {/* Exhibition Showcase Card untuk uyah-uku-hero.webp */}
          <div className='relative'>
            <div className='absolute -inset-4 rounded-[2rem] border border-seafoam/25 bg-white/5 blur-sm' />
            <div className='relative overflow-hidden rounded-[1.5rem] border border-white/25 bg-white shadow-2xl'>
              <div className='pt-4'>
                <Image
                  src='/images/uyah-uku-hero.webp'
                  alt='Uyah-Uku — Code, Community & The Sea: Balinese Traditional Salt Farmer Emblem'
                  width={1200}
                  height={857}
                  priority
                  className='h-auto w-full object-contain'
                />
              </div>
              <div className='flex flex-wrap items-center justify-between gap-2 border-t border-ocean-950/10 bg-[#f4f9fb] px-6 py-3.5 text-xs text-ocean-950/75'>
                <span className='font-semibold text-ocean-950'>{isId ? 'Emblem Resmi Lapangan & Kampanye' : 'Official Field & Campaign Emblem'}</span>
                <span className='rounded-full bg-ocean-950/10 px-3 py-1 font-medium text-ocean-950'>{isId ? 'Arsip Pesisir Bali' : 'Bali Coastal Archive'}</span>
              </div>
            </div>
          </div>
        </div>
        <div className='absolute bottom-0 left-0 h-2 w-full bg-gradient-to-r from-seafoam via-turquoise to-sand' />
      </section>

      <section className='bg-paper py-16'>
        <div className='container-wide grid gap-8 md:grid-cols-4'>
          {pillars.map(({ icon: Icon, title, text }) => (
            <div key={title} className='flex gap-4 border-b border-ocean-950/10 pb-5 md:border-b-0 md:border-r md:pr-5'>
              <Icon className='mt-1 shrink-0 text-turquoise' size={28} strokeWidth={1.5} />
              <div>
                <h2 className='font-semibold'>{title}</h2>
                <p className='mt-2 text-sm leading-6 text-ocean-950/60'>{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className='py-24'>
        <div className='container-wide grid gap-12 lg:grid-cols-[.8fr_1.2fr]'>
          <SectionHeading
            eyebrow={isId ? 'Mengapa Uyah-Uku hadir' : 'Why Uyah-Uku exists'}
            title={isId ? 'Dunia mengenal garam sebagai komoditas.' : 'The world knows salt as a commodity.'}
            description={
              isId
                ? 'Kami ingin dunia mengenal manusia di baliknya. Pengetahuan yang dijaga komunitas pesisir adalah bagian dari warisan budaya dan lingkungan kita bersama.'
                : 'We want the world to know the people behind it. The knowledge held in coastal communities is part of our shared cultural and environmental heritage.'
            }
          />
          <div className='grid gap-5 sm:grid-cols-2'>
            {(isId
              ? [
                  ['Kami mendokumentasikan pengetahuan', 'Praktik tradisional dan pengamatan lokal layak dicatat dengan penuh kepedulian.'],
                  ['Kami merawat ingatan', 'Sejarah lisan menghubungkan generasi terdahulu dengan generasi yang akan datang.'],
                  ['Kami menguatkan suara komunitas', 'Warga komunitas berhak menentukan bagaimana kisah mereka diceritakan dan dibagikan.'],
                  ['Kami menghubungkan antargenerasi', 'Perangkat digital membantu generasi muda mengenal dan menghargai warisan pesisir.'],
                ]
              : [
                  ['We document knowledge', 'Traditional practices and local observations deserve to be recorded with care.'],
                  ['We preserve memory', 'Oral histories connect past generations with the people who will come next.'],
                  ['We amplify voices', 'Community members should shape how their stories are told and shared.'],
                  ['We connect generations', 'Digital tools can help young people discover and value coastal heritage.'],
                ]
            ).map(([t, d], i) => (
              <div key={t} className='rounded-xl border border-ocean-950/10 bg-white p-6'>
                <span className='eyebrow text-turquoise'>0{i + 1}</span>
                <h3 className='mt-4 font-display text-2xl'>{t}</h3>
                <p className='mt-3 text-sm leading-6 text-ocean-950/60'>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className='bg-ocean-950 py-24 text-white'>
        <div className='container-wide'>
          <SectionHeading
            eyebrow={isId ? 'Jelajahi platform' : 'Explore the platform'}
            title={isId ? 'Arsip hidup tentang manusia, tempat, dan pengetahuan.' : 'A living archive of people, place, and knowledge.'}
            description={
              isId
                ? 'Temukan komunitas pesisir, kisah lapangan, dan sistem pengetahuan yang membuat warisan garam laut tradisional begitu bermakna.'
                : 'Discover the coastal communities, stories, and knowledge systems that make traditional sea salt heritage meaningful.'
            }
            light
          />
          <div className='mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3'>
            <FeatureCard
              number={isId ? '01 / MANUSIA' : '01 / PEOPLE'}
              title={isId ? 'Kenali Perajin Garam' : 'Meet the Salt Makers'}
              description={
                isId ? 'Kisah personal, sejarah keluarga, wawancara, dan potret para penjaga pengetahuan.' : 'Personal stories, family histories, interviews, and portraits of knowledge holders.'
              }
              href='/salt-makers'
              tone='dark'
            />
            <FeatureCard
              number={isId ? '02 / TEMPAT' : '02 / PLACE'}
              title={isId ? 'Atlas Garam Bali' : 'Salt Atlas of Bali'}
              description={
                isId ? 'Jelajahi Amed, Kusamba, dan Tejakula melalui sejarah lokal serta dokumentasi lapangan.' : 'Explore Amed, Kusamba, and Tejakula through local histories and field documentation.'
              }
              href='/salt-atlas'
              tone='dark'
            />
            <FeatureCard
              number={isId ? '03 / KISAH' : '03 / STORY'}
              title={isId ? 'Kisah dari Pesisir' : 'Stories from the Coast'}
              description={isId ? 'Esai dokumenter tentang kerja tangan, ingatan, perubahan, dan kehidupan di tepi laut.' : 'Documentary essays about work, memory, change, and life beside the sea.'}
              href='/stories'
              tone='dark'
            />
            <FeatureCard
              number={isId ? '04 / PENGETAHUAN' : '04 / KNOWLEDGE'}
              title={isId ? 'Arsip Pengetahuan Hidup' : 'Living Knowledge Archive'}
              description={
                isId
                  ? 'Kumpulan teknik, istilah lokal, praktik tradisional, dan sejarah lisan yang terus bertumbuh.'
                  : 'A growing collection of techniques, terminology, practices, and oral histories.'
              }
              href='/knowledge'
              tone='dark'
            />
            <FeatureCard
              number={isId ? '05 / LAUT' : '05 / OCEAN'}
              title={isId ? 'Jurnal Laut & Iklim' : 'Ocean & Climate Journal'}
              description={
                isId ? 'Pengamatan komunitas terhadap cuaca, musim, kondisi panen, dan perubahan pesisir.' : 'Community observations of weather, seasons, harvest conditions, and coastal change.'
              }
              href='/ocean-journal'
              tone='dark'
            />
            <FeatureCard
              number={isId ? '06 / MASA DEPAN' : '06 / FUTURE'}
              title={isId ? 'Lab Pelestarian Digital' : 'Digital Preservation Lab'}
              description={
                isId
                  ? 'Menjelajahi bagaimana teknologi yang bertanggung jawab dapat mendukung pelestarian berbasis komunitas.'
                  : 'Explore how responsible technology can support community-led preservation.'
              }
              href='/preservation-lab'
              tone='dark'
            />
          </div>
        </div>
      </section>

      <section className='py-24'>
        <div className='container-wide grid items-center gap-12 lg:grid-cols-2'>
          <div className='rounded-2xl bg-[#D9F0F7] p-9 md:p-12'>
            <MapPin className='text-ocean-800' size={30} />
            <p className='eyebrow mt-6 text-ocean-800'>{isId ? 'Atlas Garam Bali' : 'Salt Atlas of Bali'}</p>
            <h2 className='display mt-3 text-5xl'>{isId ? 'Pengetahuan berakar pada tempat.' : 'Knowledge is rooted in place.'}</h2>
            <p className='mt-5 text-sm leading-7 text-ocean-950/70'>
              {isId
                ? 'Amed, Kusamba, dan Tejakula adalah titik awal untuk mendokumentasikan keragaman warisan pembuatan garam pesisir Bali. Setiap tempat memiliki sejarah, lingkungan, dan penjaga pengetahuannya sendiri.'
                : "Amed, Kusamba, and Tejakula are starting points for documenting the diversity of Bali's coastal salt-making heritage. Each place has its own histories, environments, and knowledge holders."}
            </p>
            <Link href='/salt-atlas' className='mt-8 inline-flex items-center gap-2 rounded-full bg-ocean-950 px-5 py-3 text-sm font-semibold text-white'>
              {isId ? 'Jelajahi Atlas' : 'Explore the Atlas'} <ArrowRight size={16} />
            </Link>
          </div>
          <div className='grid gap-4'>
            {['Amed', 'Kusamba', 'Tejakula'].map((place, i) => (
              <Link href='/salt-atlas' key={place} className='group flex items-center justify-between border-b border-ocean-950/15 py-5'>
                <div>
                  <p className='eyebrow text-turquoise'>0{i + 1} · Bali, Indonesia</p>
                  <h3 className='mt-1 font-display text-3xl'>{place}</h3>
                </div>
                <ArrowUpRight className='text-turquoise transition group-hover:-translate-y-1 group-hover:translate-x-1' />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className='wave-line bg-[#e7f0eb] py-20'>
        <div className='container-wide text-center'>
          <p className='eyebrow text-turquoise'>{isId ? 'Keyakinan kami' : 'Our belief'}</p>
          <h2 className='display mx-auto mt-5 max-w-4xl text-4xl leading-tight md:text-6xl'>
            {isId ? (
              <>
                Dunia menakar garam dalam satuan ton.
                <br />
                <span className='text-turquoise'>Kami merawat pengetahuan manusia di baliknya.</span>
              </>
            ) : (
              <>
                The world measures salt in tons.
                <br />
                <span className='text-turquoise'>We preserve the knowledge of the people behind it.</span>
              </>
            )}
          </h2>
          <p className='mx-auto mt-7 max-w-2xl text-sm leading-7 text-ocean-950/65'>
            {isId
              ? 'Teknologi adalah jembatan kami. Komunitas adalah fondasi kami. Laut adalah masa depan kita bersama.'
              : 'Technology is our bridge. Community is our foundation. The sea is our shared future.'}
          </p>
          <Link href='/about' className='mt-8 inline-flex items-center gap-2 rounded-full bg-ocean-950 px-6 py-3 text-sm font-semibold text-white'>
            {isId ? 'Pelajari misi kami' : 'Discover our mission'} <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
