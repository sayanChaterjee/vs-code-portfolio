import Link from 'next/link';

import { Page, PageHeading, Row } from '@/components/ui/Page';
import { Reveal } from '@/components/ui/Reveal';
import { achievements, education, experience, focusAreas, profile } from '@/content/profile';
import { button } from '@/lib/button';

const bio =
  'Hey! I’m a computer science undergrad from Kolkata who loves building systems end to end: event-driven microservices, caching layers that make things fast, data pipelines and, lately, AI-powered products. I care about measuring what I ship, from p95 latency to model accuracy.';

const SectionTitle = ({ id, children }: { id: string; children: string }) => (
  <h2 id={id} className="mb-6 text-[28px] leading-9 tracking-[-0.01em]">
    {children}
  </h2>
);

export function About() {
  return (
    <Page>
      <PageHeading
        title="About me"
        description={`${profile.role} · ${profile.location} · @${profile.handle}`}
      />

      <p className="max-w-[860px] text-[21px] leading-[1.5] text-pretty md:text-[26px]">{bio}</p>

      <section className="mt-16" aria-labelledby="experience">
        <SectionTitle id="experience">Experience</SectionTitle>
        {experience.map((item) => (
          <Reveal key={item.role}>
            <Row
              as="p"
              label={
                <>
                  <span className="block">{item.period}</span>
                  {item.location && <span className="block text-muted">{item.location}</span>}
                </>
              }
            >
              <h3 className="text-xl leading-7">{item.role}</h3>
              <p className="text-[15px] leading-6 text-sub">{item.organization}</p>
              {item.context && <p className="text-sm leading-6 text-muted">{item.context}</p>}
              <ul className="mt-3 max-w-[680px] list-disc space-y-2 pl-4 text-[15px] leading-[23px] text-sub marker:text-muted">
                {item.points.map((point) => (
                  <li key={point} className="pl-1">
                    {point}
                  </li>
                ))}
              </ul>
            </Row>
          </Reveal>
        ))}
        <Reveal>
          <Row as="p" label={education.period}>
            <h3 className="text-xl leading-7">{education.school}</h3>
            <p className="text-[15px] leading-6 text-sub">
              {education.degree} · {education.grade}
            </p>
          </Row>
        </Reveal>
      </section>

      <section className="mt-16" aria-labelledby="landscape">
        <SectionTitle id="landscape">What I work on</SectionTitle>
        <Reveal>
          {focusAreas.map((area) => (
            <Row key={area.title} as="h3" label={<span className="text-fg">{area.title}</span>}>
              <p className="text-[15px] leading-6 text-sub">{area.body}</p>
            </Row>
          ))}
        </Reveal>
      </section>

      <section className="mt-16" aria-labelledby="achievements">
        <SectionTitle id="achievements">Achievements</SectionTitle>
        <Reveal>
          {achievements.map((item) => (
            <Row key={item.title} as="h3" label={<span className="text-fg">{item.title}</span>}>
              <p className="text-[15px] leading-6 text-sub">{item.detail}</p>
            </Row>
          ))}
        </Reveal>
      </section>

      <div className="mt-12 flex flex-wrap gap-3">
        <Link href="/projects" className={button.primary}>
          Open projects
        </Link>
        <Link href="/resume" className={button.secondary}>
          Open resume
        </Link>
      </div>
    </Page>
  );
}
