import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { HeaderProps, NavItem } from "@/lib/types/navigation";

function groupChildren(children: NavItem[]) {
  const map = new Map<string, NavItem[]>();
  for (const child of children) {
    const key = child.group ?? "";
    map.set(key, [...(map.get(key) ?? []), child]);
  }
  return [...map.entries()];
}

export default function HeaderDesktop({ items, logo, chat }: HeaderProps) {
  return (
    <div className="hidden h-[101px] lg:block">
      <div className="container-header">
        <div className="flex h-[97px] items-center justify-between gap-4">
          {logo}

          {/* relative + self-stretch: dropdown anchors to the bottom of the bar */}
          <nav
            aria-label="Primary navigation"
            className="relative flex items-center gap-5 self-stretch xl:gap-[30px]"
          >
            {items.map((item) => {
              const groups = item.children?.length
                ? groupChildren(item.children)
                : null;

              return (
                <div key={item.href} className="nav-item">
                  {/* A menu with a dropdown links to "#": it only opens the dropdown */}
                  <Link
                    href={groups ? "#" : item.href}
                    className={`nav-trigger font-primary text-base font-medium leading-4 tracking-[-0.32px] text-heading hover:text-primary ${
                      groups ? "nav-trigger--has-menu" : ""
                    }`}
                  >
                    <span className="text-trim">{item.label}</span>
                  </Link>

                  {groups && (
                    <div className="nav-dropdown font-primary" 
                          style={ 
                            item.menuColWidth
                          ? ({ "--nav-col-w": `${item.menuColWidth}px` } as React.CSSProperties)
                          : undefined
                          }>
                      {groups.map(([title, links]) => (
                        <div key={title} className="nav-col">
                          {title && <p className="nav-col-title">{title}</p>}
                          <ul className="nav-col-list">
                            {links.map((link) => (
                            <li key={`${link.label}-${link.href}`}>                                <Link href={link.href} className="nav-sublink">
                                  <span className="text-trim">{link.label}</span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Button href="/experiences">Explore Experiences</Button>
            {chat}
          </div>
        </div>
      </div>
    </div>
  );
}