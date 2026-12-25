import { useId, useRef } from "react";
import { HiOutlineX } from "react-icons/hi";
import type { CaseStudy } from "../../data/portfolio";
import TagList from "../Section/TagList";
import TextLink from "../Section/TextLink";
import Pipeline from "./Pipeline";

/** A "Read case study" button and the dialog it opens. Escape and a click outside also close it. */
export default function CaseStudyDialog({ study }: { study: CaseStudy }) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const details = [
    { term: "Problem", text: study.problem },
    { term: "Approach", text: study.approach },
    { term: "Result", text: study.result },
  ];

  return (
    <>
      <button
        type="button"
        onClick={() => ref.current?.showModal()}
        className="cursor-pointer font-medium text-cyan-400 underline decoration-cyan-400/40 underline-offset-4 transition hover:decoration-cyan-400"
      >
        Read case study
        <span className="sr-only"> for {study.title}</span>
      </button>

      <dialog
        ref={ref}
        aria-labelledby={titleId}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-4xl overflow-y-auto rounded-2xl border border-white/15 bg-gray-900 text-white backdrop:bg-black/75"
      >
        <div className="p-6 sm:p-10">
          <div className="flex items-start justify-between gap-6">
            <h3 id={titleId} className="text-2xl font-bold tracking-tight sm:text-3xl">
              {study.title}
            </h3>
            <button
              type="button"
              aria-label="Close case study"
              onClick={() => ref.current?.close()}
              className="-mt-1 -mr-2 cursor-pointer p-2 text-2xl text-gray-300 transition hover:text-cyan-400"
            >
              <HiOutlineX aria-hidden="true" />
            </button>
          </div>
          <p className="mt-2 text-gray-300">
            <span className="text-2xl font-bold text-cyan-400">{study.metric}</span> {study.metricLabel}
          </p>

          <div className="mt-8">
            <Pipeline steps={study.steps} />
          </div>

          <dl className="mt-8 grid gap-6 md:grid-cols-3 md:gap-8">
            {details.map(({ term, text }) => (
              <div key={term}>
                <dt className="font-semibold">{term}</dt>
                <dd className="mt-1 leading-relaxed text-gray-300">{text}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <TagList items={study.tech} />
            {study.code && (
              <TextLink href={study.code} about={study.title}>
                View code
              </TextLink>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
