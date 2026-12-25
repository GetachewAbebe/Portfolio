import { useEffect, useState } from "react";

/** The id of the section crossing the middle of the screen, or "" when none of them is. */
export function useActiveSection(ids: string[]): string {
  const [active, setActive] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) setActive(target.id);
          else setActive((current) => (current === target.id ? "" : current));
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    for (const id of ids) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [ids]);

  return active;
}
