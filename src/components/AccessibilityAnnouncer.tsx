
import {
  useDebouncedValue,
} from "../hooks/useDebouncedValue";

interface AccessibilityAnnouncerProps {
  message: string;
}

export default function AccessibilityAnnouncer({
  message,
}: AccessibilityAnnouncerProps) {

  const announcement =
    useDebouncedValue(message, 500);

  return (

    <div
      className="sr-only"
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >

      {announcement}

    </div>

  );
}
