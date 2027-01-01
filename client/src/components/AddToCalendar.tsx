import { CalendarPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { googleCalendar, icsPath, type LiveQa } from "@/lib/liveQa";

const item = "px-4 py-3 text-base cursor-pointer";

/** One button, two choices: Google Calendar on the web, or a file that Apple Calendar and Outlook open. */
export default function AddToCalendar({ qa }: { qa: LiveQa }) {
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button size="lg" variant="outline" className="rounded-full [border-color:#d9a520] bg-transparent text-white hover:bg-primary/15 hover:text-white" data-testid="button-add-to-calendar">
          <CalendarPlus className="w-5 h-5 mr-2" aria-hidden="true" />
          Add to calendar
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="bg-[#111] border-primary/40 text-white">
        <DropdownMenuItem asChild className={item}>
          <a href={googleCalendar(qa)} target="_blank" rel="noopener noreferrer" data-testid="link-calendar-google">Google Calendar</a>
        </DropdownMenuItem>
        <DropdownMenuItem asChild className={item}>
          <a href={icsPath(qa)} data-testid="link-calendar-ics">Apple Calendar or Outlook</a>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
