import { Page, PageHeading, Row } from '@/components/ui/Page';
import { skillGroups } from '@/content/skills';

export function Skills() {
  return (
    <Page>
      <PageHeading
        title="Skills"
        description="The languages, frameworks and tools I reach for, from the first commit to production."
      />
      {skillGroups.map(({ category, skills }) => (
        <section key={category} aria-label={category}>
          <Row label={category} marker>
            <ul className="flex flex-wrap gap-x-7 gap-y-1 text-lg leading-8 md:-mt-1 md:text-[21px]">
              {skills.map(({ name, Icon }) => (
                <li key={name} className="flex items-center gap-2.5">
                  <Icon size={20} className="shrink-0 text-sub" aria-hidden />
                  {name}
                </li>
              ))}
            </ul>
          </Row>
        </section>
      ))}
    </Page>
  );
}
