import Image from "next/image";
import { fall2026Recaps, metricValue, type ChapterRecap } from "@/lib/chapter-impact";

export function ChapterRecaps({ recaps = fall2026Recaps }: { recaps?: ChapterRecap[] }) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {recaps.map(recap => (
        <article key={recap.id} id={recap.id} className="scroll-mt-28 border-t-2 border-gt-gold py-5">
          <p className="text-sm font-semibold text-slate-500">
            <time dateTime={recap.date}>{recap.displayDate}</time>
            <span aria-hidden="true" className="mx-2">·</span>
            {recap.category}
          </p>
          <h3 className="mt-3 text-2xl font-bold text-gt-navy">{recap.title}</h3>
          <p className="mt-3 leading-7 text-slate-600">{recap.summary}</p>
          <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-4">
            {recap.metrics.map(metric => (
              <div key={metric.label} className="flex flex-col-reverse gap-1">
                <dt className="text-sm text-slate-600">{metric.label}</dt>
                <dd className="text-3xl font-bold tabular-nums text-gt-navy">{metricValue(metric)}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-sm leading-6 text-slate-500">{recap.dataNote}</p>
          {recap.collaborators?.length ? (
            <p className="mt-4 text-sm leading-6 text-slate-600">
              <span className="font-semibold text-gt-navy">With </span>
              {recap.collaborators.join(" · ")}
            </p>
          ) : null}
          {recap.source ? (
            <a href={recap.source.href} className="text-link mt-4 inline-block font-semibold">
              {recap.source.label} <span aria-hidden="true">↗</span>
            </a>
          ) : null}
          {recap.photos.length > 0 ? (
            <details className="mt-5 rounded-lg bg-gt-cream p-4">
              <summary className="cursor-pointer font-semibold text-gt-navy">Event photos & materials</summary>
              <div className="mt-4 grid gap-4">
                {recap.photos.map(photo => (
                  <figure key={photo.src}>
                    <a href={photo.src}>
                      <Image src={photo.src} alt={photo.alt} width={1268} height={1540} className="mx-auto max-h-96 w-auto max-w-full rounded-lg object-contain" />
                    </a>
                    <figcaption className="mt-2 text-sm leading-6 text-slate-600">{photo.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </details>
          ) : null}
          {recap.feedback.filter(feedback => feedback.permissionToPublish).map(feedback => (
            <figure key={`${feedback.attribution}-${feedback.quote}`} className="mt-5 border-l-2 border-gt-gold pl-4">
              <blockquote className="leading-7 text-gt-navy">“{feedback.quote}”</blockquote>
              <figcaption className="mt-2 text-sm text-slate-500">{feedback.attribution}</figcaption>
            </figure>
          ))}
        </article>
      ))}
    </div>
  );
}
