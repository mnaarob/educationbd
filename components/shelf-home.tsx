import { PageHeading } from "@/components/page-heading";
import { ShelfOpens } from "@/components/recent-opens";
import { ShelfPicker } from "@/components/shelf-picker";
import { StoryCard, StoryGrid } from "@/components/story-card";
import { getViewer } from "@/lib/auth";
import type { SubjectCard } from "@/lib/catalog";
import { listRecentOpens, listSubjects } from "@/lib/data";
import { shelfLabel, type Shelf } from "@/lib/shelf";
import { trackLabel } from "@/lib/tracks";

function SubjectShelf({ label, subjects }: { label: string; subjects: SubjectCard[] }) {
  return (
    <StoryGrid>
      {subjects.map((subject) => (
        <StoryCard
          key={subject.slug}
          href={`/subject/${subject.slug}`}
          number={subject.sort_order}
          label={label}
          title={subject.title_bn}
          excerpt={subject.summary_bn}
          action={subject.ready ? "সমাধান" : "শীঘ্রই"}
        />
      ))}
    </StoryGrid>
  );
}

export async function ShelfHome({ shelf }: { shelf: Shelf | null }) {
  const viewer = await getViewer();
  const otherPath = viewer.track && viewer.track !== "hsc" && viewer.track !== "ssc" ? trackLabel(viewer.track) : null;
  const saved = shelf && viewer.userId ? await listRecentOpens(viewer.userId) : [];
  const subjects = shelf ? (await listSubjects(shelf)).subjects : [];
  const label = shelf ? shelfLabel(shelf) : null;

  return (
    <main>
      {otherPath ? (
        <PageHeading
          title={otherPath}
          subtitle="এই পথের সমাধান এখনো সাজানো হচ্ছে। আপাতত এসএসসি বা এইচএসসি বেছে নাও।"
        />
      ) : (
        <PageHeading title="কোন পরীক্ষা?" subtitle="এসএসসি বা এইচএসসি বেছে নাও। সেই পথের বিষয় ও অধ্যায় খুলবে।" />
      )}
      <ShelfPicker current={shelf} />
      {shelf && label ? (
        <div id="shelf" className="mt-12 scroll-mt-8">
          <ShelfOpens shelf={shelf} saved={saved} />
          <h2 className="mb-8 text-center font-serif text-[1.45rem] leading-tight font-bold tracking-[-0.03em] text-ink sm:text-[1.7rem]">
            {label}
          </h2>
          <SubjectShelf label={label} subjects={subjects} />
        </div>
      ) : null}
    </main>
  );
}
