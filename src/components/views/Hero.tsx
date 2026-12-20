import Image from 'next/image';
import Link from 'next/link';
import { VscArrowRight, VscCloudDownload } from 'react-icons/vsc';

import { AutoplayVideo } from '@/components/ui/AutoplayVideo';
import { MeasuredDiff } from '@/components/ui/MeasuredDiff';
import { Page } from '@/components/ui/Page';
import { highlights } from '@/content/measured';
import { profile, resume } from '@/content/profile';
import { projects } from '@/content/projects';
import { button } from '@/lib/button';
import { cn } from '@/lib/cn';
import { driveLinks } from '@/lib/drive';

const resumeLinks = driveLinks(resume.driveUrl);

export function Hero() {
  return (
    <Page>
      <div className="grid gap-y-8 @[52rem]:grid-cols-[minmax(0,1fr)_264px] @[52rem]:gap-x-12 @[52rem]:gap-y-12">
        <header>
          <h1 className="text-[44px] leading-[1.09] tracking-[-0.02em] @lg:text-[56px] @[52rem]:whitespace-nowrap @[56rem]:text-[68px] @[56rem]:leading-[1.06]">
            {profile.firstName} <br className="@lg:hidden" />
            {profile.lastName}
          </h1>
          <p className="mt-4 max-w-[560px] text-[17px] leading-[1.53] text-pretty text-sub md:mt-5 md:text-[19px]">
            {profile.intro}
          </p>
          <div className="mt-6 flex flex-wrap gap-2 md:mt-7 md:gap-3">
            <Link href="/projects" className={button.primary}>
              Open projects <VscArrowRight className="hidden md:block" aria-hidden />
            </Link>
            {resumeLinks && (
              <a
                href={resumeLinks.download}
                target="_blank"
                rel="noopener noreferrer"
                className={button.secondary}
              >
                Download resume <VscCloudDownload className="hidden md:block" aria-hidden />
              </a>
            )}
          </div>
        </header>

        <ul
          aria-label="Highlights"
          className="order-last self-end text-sm @[52rem]:order-none @[52rem]:border-0"
        >
          {profile.highlights.map((item) => (
            <li
              key={item.name}
              className="flex h-8 items-center justify-between border-t border-line"
            >
              <span>{item.name}</span>
              <span className="text-sub">{item.detail}</span>
            </li>
          ))}
        </ul>

        <div className="@[52rem]:col-span-2">
          <MeasuredDiff title="measured.diff" items={highlights} />
        </div>

        <ul
          aria-label="Projects"
          className="grid gap-x-6 gap-y-8 @2xl:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] @[52rem]:col-span-2"
        >
          {projects.map((project, i) => (
            <li key={project.slug}>
              <Link href={`/projects/${project.slug}`} className="group block">
                <span
                  className={cn(
                    'relative block aspect-[16/10] overflow-hidden rounded-xl border border-line transition-colors group-hover:border-line-strong',
                    i === 0 ? '@2xl:aspect-[16/9]' : '@2xl:aspect-[403/317]',
                  )}
                >
                  {project.media.video ? (
                    <AutoplayVideo {...project.media.video} />
                  ) : (
                    <Image
                      src={project.media.cover.src}
                      alt={project.media.cover.alt}
                      fill
                      sizes="(min-width: 1120px) 36rem, 100vw"
                      className="object-cover object-top"
                    />
                  )}
                </span>
                <span className="mt-4 flex items-center justify-between text-[22px] leading-7">
                  {project.name}
                  <VscArrowRight
                    size={18}
                    className="text-sub transition-colors group-hover:text-accent"
                    aria-hidden
                  />
                </span>
                <span className="mt-1 block text-[15px] leading-[22px] text-sub">
                  {project.brief}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Page>
  );
}
