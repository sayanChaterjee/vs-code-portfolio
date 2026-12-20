import { Page, PageHeading, Row } from '@/components/ui/Page';
import { skills } from '@/content/skills';

export function Skills() {
  return (
    <Page>
      <PageHeading
        title="Skills"
        description="The languages, frameworks and tools I reach for, from the first commit to production."
      />
      {skills.map(({ category, names }) => (
        <section key={category} aria-label={category}>
          <Row label={category} marker>
            <ul className="flex flex-wrap gap-x-7 gap-y-1 text-lg leading-8 md:-mt-1 md:text-[21px]">
              {names.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </Row>
        </section>
      ))}
    </Page>
  );
}
